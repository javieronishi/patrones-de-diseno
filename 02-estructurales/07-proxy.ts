export { }

// operación común
interface Internet {
  connect(url: string): void
}

// Objeto real
class RealInternet implements Internet{
  connect(url: string): void {
    console.log(`Conectando a ${url}`)
  }
}

class ProxyInternet implements Internet {
  private realInternet = new RealInternet();

  private bannedSites: string[] = ['facebook.com', "twitter.com"];

  connect(url: string): void {
    if (this.bannedSites.includes(url)) {
      console.log(`Acceso denegado a ${url}`)
      return;
    } else {
      this.realInternet.connect(url)
    }
  }
}

// Uso del patrón
const proxy = new ProxyInternet();
proxy.connect("google.com");
proxy.connect("facebook.com");
proxy.connect("twitter.com")
