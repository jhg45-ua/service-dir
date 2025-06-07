import { clientInfo } from './clientInfo.ts';

function setupToggleButton(serviceCard: HTMLElement) {
  const toggleButton = serviceCard.querySelector('.toggle-manual') as HTMLButtonElement | null;
  const manualLinks = serviceCard.querySelector('.manual-links') as HTMLElement | null;
  if (toggleButton && manualLinks) {
    toggleButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isHidden = manualLinks.classList.contains('hidden');
      if (isHidden) {
        manualLinks.classList.remove('hidden');
        toggleButton.classList.add('active');
      } else {
        manualLinks.classList.add('hidden');
        toggleButton.classList.remove('active');
      }
    });
  }
}

async function setupServiceCard(serviceCard: HTMLElement) {
  const autoLink = serviceCard.querySelector('.auto-link') as HTMLAnchorElement | null;
  const connectionType = serviceCard.querySelector('.connection-type') as HTMLElement | null;
  const url_ts = (serviceCard.querySelector('.tailscale-link') as HTMLAnchorElement | null)?.href;
  const url_local = (serviceCard.querySelector('.local-link') as HTMLAnchorElement | null)?.href;
  if (!autoLink || !connectionType || !url_ts || !url_local) return;
  const data = await clientInfo.getConnectionInfo();
  let targetUrl: string, connectionLabel: string, connectionIcon: string;
  autoLink.classList.remove('tailscale', 'local');
  if (data.isTailscale) {
    targetUrl = url_ts;
    connectionLabel = 'Tailscale';
    connectionIcon = '🔗';
    autoLink.classList.add('tailscale');
  } else {
    targetUrl = url_local;
    connectionLabel = 'Local';
    connectionIcon = '🏠';
    autoLink.classList.add('local');
  }
  autoLink.href = targetUrl;
  connectionType.textContent = `${connectionIcon} ${connectionLabel}`;
}

function initAllServiceCards() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    setupToggleButton(card as HTMLElement);
    setupServiceCard(card as HTMLElement);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAllServiceCards);
} else {
  initAllServiceCards();
} 