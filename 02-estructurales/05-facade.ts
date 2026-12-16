export { }

class TV {
  on(): void {
    console.log('TV encendida')
  }
}

class SoundSystem {
  on(): void {
    console.log('Sistema de sonido encendido')
  }
}

class DVDPlayer {
  on(): void {
    console.log('DVD player encendido')
  }
  play(): void {
    console.log('Reproduciendo película')
  }
}

// Fachada
class HomeTheaterFacade {
  constructor(
    private tv: TV,
    private soundSystem: SoundSystem,
    private dvdPlayer: DVDPlayer
  ) { }

  // Método simple
  watchMovie(): void {
    this.tv.on();
    this.soundSystem.on();
    this.dvdPlayer.on();
    this.dvdPlayer.play();
  }
}

// Uso del patrón
const tv = new TV();
const soundSystem = new SoundSystem();
const dvdPlayer = new DVDPlayer();

const homeTheaterFacade = new HomeTheaterFacade(tv, soundSystem, dvdPlayer);
homeTheaterFacade.watchMovie();
