class BaseAnimal {
    void makeSound() {
        System.out.println("Some sound");
    }
}

class HouseDog extends BaseAnimal {
    @Override
    void makeSound() {
        System.out.println("Bark");
    }
}

public class InheritanceExample {
    public static void main(String[] args) {
        BaseAnimal genericAnimal = new BaseAnimal();
        BaseAnimal petDog = new HouseDog();

        genericAnimal.makeSound();
        petDog.makeSound();
    }
}
