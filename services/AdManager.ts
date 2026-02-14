// Adsterra Ad Manager Integration
export class AdManager {
  private static instance: AdManager;
  private isInitialized = false;

  private constructor() {}

  static getInstance(): AdManager {
    if (!AdManager.instance) {
      AdManager.instance = new AdManager();
    }
    return AdManager.instance;
  }

  init() {
    if (this.isInitialized) return;
    
    // Auto-redirecting scripts (Popunder/Social Bar) have been removed 
    // to keep the user inside the application.

    this.isInitialized = true;
    console.log("AdManager: Adsterra Initialized (Passive Ads Only)");
  }

  // 320x50 Banner - Iframe injection to avoid document.write issues in React
  showBanner(containerId: string) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = ''; // Clear previous
    const iframe = document.createElement('iframe');
    iframe.width = '320';
    iframe.height = '50';
    iframe.style.border = 'none';
    iframe.style.overflow = 'hidden';
    iframe.scrolling = 'no';
    
    container.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <html>
          <body style="margin:0;padding:0;overflow:hidden;background-color:transparent;">
            <script>
              atOptions = {
                'key' : '2720b7b9c66d2e01c797b0fe25f72cf4',
                'format' : 'iframe',
                'height' : 50,
                'width' : 320,
                'params' : {}
              };
            </script>
            <script src="https://www.highperformanceformat.com/2720b7b9c66d2e01c797b0fe25f72cf4/invoke.js"></script>
          </body>
        </html>
      `);
      doc.close();
    }
  }

  // Native Banner (Widget 4:1)
  showNativeBanner(containerId: string) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // The script expects a specific ID for the div
    const requiredDivId = "container-7b8c74ba936578e635a59386bab46527";

    container.innerHTML = '';
    const adDiv = document.createElement('div');
    adDiv.id = requiredDivId;
    container.appendChild(adDiv);

    const script = document.createElement('script');
    script.src = "https://pl28711822.effectivegatecpm.com/7b8c74ba936578e635a59386bab46527/invoke.js";
    script.async = true;
    script.dataset.cfasync = "false";
    
    container.appendChild(script);
  }

  // Reward Ad (Simulated, no redirect)
  async showRewardAd(): Promise<boolean> {
    console.log('AdManager: Simulating Reward Ad (No Redirect)...');
    
    // Logic to open external site removed.
    // Simulating "Watching" an ad with a delay.
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true); // Reward granted
      }, 2000);
    });
  }
}

export const adManager = AdManager.getInstance();