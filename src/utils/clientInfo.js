// Utilidades para detección de conexión del lado del cliente

export class ClientInfo {
  constructor() {
    this.info = null;
  }

  async getConnectionInfo() {
    if (this.info) {
      return this.info;
    }

    // Detectar según la URL actual (hostname)
    const hostname = window.location.hostname;
    
    this.info = {
      hostname: hostname,
      isTailscale: this.isTailscaleHostname(hostname),
      isLocal: this.isLocalHostname(hostname),
      connectionType: this.getConnectionType(hostname),
      timestamp: new Date().toISOString()
    };

    return this.info;
  }

  isTailscaleHostname(hostname) {
    // IPs específicas de Tailscale configuradas en tu red
    const tailscaleIPs = [
      '100.109.21.11',  // Tu servidor principal Tailscale
      '100.93.159.95'   // Tu otro servidor Tailscale
    ];
    
    // También detectar cualquier IP en el rango de Tailscale
    const isTailscaleRange = this.isTailscaleIP(hostname);
    
    return tailscaleIPs.includes(hostname) || isTailscaleRange;
  }

  isLocalHostname(hostname) {
    // IPs locales específicas de tu red
    const localIPs = [
      '192.168.1.39',   // Tu servidor local
      '192.168.1.90',   // Tu otro servidor local
      'localhost',
      '127.0.0.1'
    ];
    
    // También detectar cualquier IP en rangos locales
    const isLocalRange = this.isLocalIP(hostname);
    
    return localIPs.includes(hostname) || isLocalRange || hostname.endsWith('.local');
  }

  isTailscaleIP(ip) {
    if (!ip || ip === 'unknown') return false;
    
    // Rangos de IP de Tailscale (CGNAT - 100.64.0.0/10)
    const tailscaleRanges = [
      { start: '100.64.0.0', end: '100.127.255.255' },
    ];
    
    const ipNum = this.ipToNumber(ip);
    if (isNaN(ipNum)) return false;
    
    return tailscaleRanges.some(range => {
      const startNum = this.ipToNumber(range.start);
      const endNum = this.ipToNumber(range.end);
      return ipNum >= startNum && ipNum <= endNum;
    });
  }

  isLocalIP(ip) {
    if (!ip || ip === 'unknown') return false;
    
    const localRanges = [
      /^127\./, // 127.0.0.0/8 (localhost)
      /^10\./, // 10.0.0.0/8 (private)
      /^172\.(1[6-9]|2\d|3[01])\./, // 172.16.0.0/12 (private)
      /^192\.168\./, // 192.168.0.0/16 (private)
      /^::1$/, // IPv6 localhost
      /^fe80:/, // IPv6 link-local
    ];
    
    return localRanges.some(range => range.test(ip));
  }

  getConnectionType(hostname) {
    if (this.isTailscaleHostname(hostname)) return 'tailscale';
    if (this.isLocalHostname(hostname)) return 'local';
    return 'external';
  }

  ipToNumber(ip) {
    try {
      return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet), 0) >>> 0;
    } catch (error) {
      return NaN;
    }
  }
}

// Instancia global
export const clientInfo = new ClientInfo();
