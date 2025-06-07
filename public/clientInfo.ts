// Utilidades para detección de conexión del lado del cliente en TypeScript

export interface ConnectionInfo {
  hostname: string;
  isTailscale: boolean;
  isLocal: boolean;
  connectionType: 'tailscale' | 'local' | 'external';
  preferredNetwork: 'tailscale' | 'local';
  timestamp: string;
}

export class ClientInfo {
  private info: ConnectionInfo | null = null;

  async getConnectionInfo(): Promise<ConnectionInfo> {
    if (this.info) {
      return this.info;
    }
    const hostname = window.location.hostname;
    const isTailscale = this.isTailscaleHostname(hostname);
    const isLocal = this.isLocalHostname(hostname);
    this.info = {
      hostname,
      isTailscale,
      isLocal,
      connectionType: this.getConnectionType(hostname),
      preferredNetwork: isTailscale ? 'tailscale' : 'local',
      timestamp: new Date().toISOString(),
    };
    return this.info;
  }

  isTailscaleHostname(hostname: string): boolean {
    const tailscaleIPs = [
      '100.109.21.11',
    ];
    const isTailscaleRange = this.isTailscaleIP(hostname);
    return tailscaleIPs.includes(hostname) || isTailscaleRange;
  }

  isLocalHostname(hostname: string): boolean {
    const localIPs = [
      '192.168.1.39',
      '192.168.1.90',
      'localhost',
      '127.0.0.1',
    ];
    const isLocalRange = this.isLocalIP(hostname);
    return localIPs.includes(hostname) || isLocalRange || hostname.endsWith('.local');
  }

  isTailscaleIP(ip: string): boolean {
    if (!ip || ip === 'unknown') return false;
    const parts = ip.split('.');
    if (parts.length !== 4) return false;
    const firstOctet = parseInt(parts[0]);
    const secondOctet = parseInt(parts[1]);
    return firstOctet === 100 && secondOctet >= 64 && secondOctet <= 127;
  }

  isLocalIP(ip: string): boolean {
    if (!ip || ip === 'unknown') return false;
    const localRanges = [
      /^127\./, // 127.0.0.0/8 (localhost)
      /^10\./, // 10.0.0.0/8 (private)
      /^172\.(1[6-9]|2\d|3[01])\./, // 172.16.0.0/12 (private)
      /^192\.168\./, // 192.168.0.0/16 (private)
      /^::1$/, // IPv6 localhost
      /^fe80:/, // IPv6 link-local
    ];
    return localRanges.some((range) => range.test(ip));
  }

  getConnectionType(hostname: string): 'tailscale' | 'local' | 'external' {
    if (this.isTailscaleHostname(hostname)) return 'tailscale';
    if (this.isLocalHostname(hostname)) return 'local';
    return 'external';
  }
}

export const clientInfo = new ClientInfo(); 