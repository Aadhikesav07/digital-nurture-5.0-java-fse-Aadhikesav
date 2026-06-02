class VehicleProfile {
    private final String manufacturer;
    private final String modelName;
    private final int releaseYear;

    VehicleProfile(String manufacturer, String modelName, int releaseYear) {
        this.manufacturer = manufacturer;
        this.modelName = modelName;
        this.releaseYear = releaseYear;
    }

    void printDetails() {
        System.out.println(manufacturer + " " + modelName + " " + releaseYear);
    }
}

public class CarDemo {
    public static void main(String[] args) {
        VehicleProfile firstCar = new VehicleProfile("Toyota", "Corolla", 2020);
        VehicleProfile secondCar = new VehicleProfile("Honda", "Civic", 2019);

        firstCar.printDetails();
        secondCar.printDetails();
    }
}
