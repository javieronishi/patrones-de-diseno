export { }

interface INotification {
  send(message: string): void;
}

class EmailNotification implements INotification {
  send(message: string): void {
    console.log(`[Email] Enviando correo con el mensaje: ${message}`)
  }
}

class SMSNotification implements INotification {
  send(message: string): void {
    console.log(`[SMS] Enviando SMS con el mensaje: ${message}`)
  }
}

class PushNotification implements INotification {
  send(message: string): void {
    console.log(`[Push] Enviando notificación push con el mensaje: ${message}`)
  }
}

type NotificationType = 'email' | 'sms' | 'push'

class NotificationFactory {
  public static create(type: NotificationType): INotification {
    switch (type) {
      case 'email':
        return new EmailNotification();
      case 'sms':
        return new SMSNotification();
      case 'push':
        return new PushNotification();
      default:
        throw new Error('Tipo de notificación no válido')
    }
  }
}

function main() {
  console.log('--- Iniciando sistema de notificaciones ---');

  // Ejemplo 1
  const myNotifier = NotificationFactory.create('email');
  myNotifier.send('Hola, este es un ejemplo de Factory Method');

  // Ejemplo 2
  const deliverTo: NotificationType[] = ['email', 'sms', 'push']

  deliverTo.forEach((type) => {
    const service = NotificationFactory.create(type)
    service.send('Alerta del sistema')
  })
}

main();
