//SOLID
// single responsibility principle
// open/closed principle
// liskov substitution principle
// interface segregation principle
// dependency inversion principle

//S
//bad example
class Article {
  constructor(title, content) {
    this.title = title;
    this.content = content;
  }
 
  save() {
    console.log(`Збереження статті: "${this.title}"`);
    // Уявімо, тут код для збереження в базу
  }
 
  print() {
    console.log(`Друк статті:\nЗаголовок: ${this.title}\nЗміст: ${this.content}`);
  }
}
 
const article = new Article("SOLID у JavaScript", "Принцип єдиної відповідальності...");
article.save();
article.print();

// good example
class Article1{
    constructor(title, content){
        this.title = title;
        this.content = content;
    }
}
class ArticleRepository{
    save(article){
        console.log(`Збереження статті: "${article.title}"`);
        // Уявімо, тут код для збереження в базу
    }
    print(article){
        console.log(`Друк статті:\nЗаголовок: ${article.title}\nЗміст: ${article.content}`);
    }
}
const article2 = new Article("SOLID у JavaScript", "Принцип єдиної відповідальності...");
const repository = new ArticleRepository();
repository.save(article2);
repository.print(article2);

//O
//bad example
class DeliveryCostCalculator {
  calculateCost(type, weight) {
    if (type === "courier") {
      return weight * 10;
    } else if (type === "postal") {
      return weight * 5;
    } else {
      throw new Error("Невідомий тип доставки");
    }
  }
}
 
// good example
class DeliveryCostCalculator1{
    calculateCost(weight){
        throw new Error('Method calculateCost() must be implemented');
    }
}
class CourierDelivery extends DeliveryCostCalculator1{
    calculateCost(weight){
        return weight * 10;
    }
}
class PostalDelivery extends DeliveryCostCalculator1{
    calculateCost(weight){
        return weight * 5;
    }
}
const courier = new CourierDelivery();
console.log(courier.calculateCost(2));
const postal = new PostalDelivery();
console.log(postal.calculateCost(2));

//L
//bad example
class Payment {
  payWithCard(amount) {
    console.log(`Оплата карткою: ${amount} грн.`);
  }
}

class CreditCardPayment extends Payment {}

class PayPalPayment extends Payment {}

const creditPayment = new CreditCardPayment();
creditPayment.payWithCard(100); // Все добре

const paypalPayment = new PayPalPayment();
paypalPayment.payWithCard(100); // ??? PayPal не платить карткою!
 
// good example
class PaymentMethod{
    pay(amount){
        throw new Error('Method pay() must be implemented');
    }
}
class CreditCardPayment2 extends PaymentMethod{
    pay(amount){
        console.log(`Оплата карткою: ${amount} грн.`);
    }
}
class PayPalPayment2 extends PaymentMethod{
    pay(amount){
        console.log(`Оплата через PayPal: ${amount} грн.`);
    }
}
const creditPayment2 = new CreditCardPayment2();
creditPayment2.pay(100);
const paypalPayment2 = new PayPalPayment2();
paypalPayment2.pay(100);


//I
//make modules for AudioPlayer and VideoPlayer
//without forcing them to implement all methods of MediaPlayer
//good example
class AudioPlayer{
    playAudio(file){
        console.log(`Відтворення аудіо файлу: ${file}`);
    }
    stopAudio(){
        console.log('Зупинка аудіо відтворення');
    }
}
class VideoPlayer{
    playVideo(file){
        console.log(`Відтворення відео файлу: ${file}`);
    }
    stopVideo(){
        console.log('Зупинка відео відтворення');
    }
}
const audioPlayer = new AudioPlayer();
audioPlayer.playAudio('song.mp3');
audioPlayer.stopAudio();
const videoPlayer = new VideoPlayer();
videoPlayer.playVideo('movie.mp4');
videoPlayer.stopVideo();

//D
//bad example
class UserService {
  constructor() {
    this.apiClient = new SomeFixedAPIClient();
  }

  async getUser(id) {
    const data = await this.apiClient.fetchUser(id);
    return data;
  }
}

class SomeFixedAPIClient {
  async fetchUser(id) {
    // виконуємо запит до певного API
    return { id, name: "John Doe" };
  }
}

const service = new UserService();
service.getUser(1).then(user => console.log(user));

// good example
class UserService2{
    constructor(apiClient){
        this.apiClient = apiClient;
    }
}
class SomeAPICLient{
    async fetchUser(id){
        return {id, name: "John Doe"};
    }
}

const apiClient = new SomeAPICLient();
const service2 = new UserService2(apiClient);
service2.apiClient.fetchUser(1).then(user => console.log(user));