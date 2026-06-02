interface Playable {
    void play();
}

class AcousticGuitar implements Playable {
    @Override
    public void play() {
        System.out.println("Guitar playing");
    }
}

class GrandPiano implements Playable {
    @Override
    public void play() {
        System.out.println("Piano playing");
    }
}

public class InterfaceDemo {
    public static void main(String[] args) {
        Playable[] instruments = {new AcousticGuitar(), new GrandPiano()};
        for (Playable instrument : instruments) {
            instrument.play();
        }
    }
}
