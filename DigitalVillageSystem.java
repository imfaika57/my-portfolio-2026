import java.util.ArrayList;
import java.util.InputMismatchException;
import java.util.Scanner;

// ======================= Citizen Class =======================
class Citizen {
    private int citizenId;
    private String name;
    private String address;

    public Citizen(int citizenId, String name, String address) {
        this.citizenId = citizenId;
        this.name = name;
        this.address = address;
    }

    // Getter methods
    public int getCitizenId() { return citizenId; }
    public String getName() { return name; }
    public String getAddress() { return address; }
}

// ======================= Abstract Service Class =======================
abstract class Service {
    protected int serviceId;
    protected String serviceName;

    public Service(int serviceId, String serviceName) {
        this.serviceId = serviceId;
        this.serviceName = serviceName;
    }

    public abstract void processRequest(); // Polymorphic behavior

    public String getServiceName() { return serviceName; }
}

// ======================= Specific Services (Inheritance + Polymorphism) =======================
class WaterService extends Service {
    public WaterService(int id) {
        super(id, "Water Supply Service");
    }

    @Override
    public void processRequest() {
        System.out.println("Processing Water Service request...");
    }
}

class ElectricityService extends Service {
    public ElectricityService(int id) {
        super(id, "Electricity Service");
    }

    @Override
    public void processRequest() {
        System.out.println("Processing Electricity Service request...");
    }
}

class BirthCertificateService extends Service {
    public BirthCertificateService(int id) {
        super(id, "Birth Certificate Service");
    }

    @Override
    public void processRequest() {
        System.out.println("Processing Birth Certificate request...");
    }
}

// ======================= Service Request Class =======================
class ServiceRequest {
    private Citizen citizen;
    private Service service;
    private String status;

    public ServiceRequest(Citizen citizen, Service service) {
        this.citizen = citizen;
        this.service = service;
        this.status = "Pending";
    }

    // Process the request and update status
    public void process() {
        service.processRequest();
        status = "Completed";
        System.out.println("Request completed for citizen: " + citizen.getName());
    }

    // Display the request status
    public void showStatus() {
        System.out.println("Citizen: " + citizen.getName() + " | Service: " + service.getServiceName() + " | Status: " + status);
    }
}

// ======================= Main System =======================
public class DigitalVillageSystem {
    static Scanner sc = new Scanner(System.in);
    static ArrayList<Citizen> citizens = new ArrayList<>();
    static ArrayList<ServiceRequest> requests = new ArrayList<>();

    public static void main(String[] args) {
        System.out.println("===== Welcome to Digital Village Service Management System =====");
        int choice;

        do {
            try {
                showMenu();
                choice = sc.nextInt();
                sc.nextLine(); // consume newline

                switch (choice) {
                    case 1 -> registerCitizen();
                    case 2 -> submitRequest();
                    case 3 -> processRequests();
                    case 4 -> viewRequests();
                    case 0 -> System.out.println("Exiting system. Goodbye!");
                    default -> System.out.println("Invalid choice! Please select again.");
                }
            } catch (InputMismatchException e) {
                System.out.println("Invalid input! Please enter a number.");
                sc.nextLine(); // clear invalid input
                choice = -1;
            }
        } while (choice != 0);
    }

    // ======================= Display Menu =======================
    static void showMenu() {
        System.out.println("\n1. Register Citizen");
        System.out.println("2. Submit Service Request");
        System.out.println("3. Process All Requests (Officer)");
        System.out.println("4. View All Requests");
        System.out.println("0. Exit");
        System.out.print("Enter your choice: ");
    }

    // ======================= Register Citizen =======================
    static void registerCitizen() {
        try {
            System.out.print("Enter Citizen ID: ");
            int id = sc.nextInt();
            sc.nextLine(); // consume newline
            System.out.print("Enter Name: ");
            String name = sc.nextLine();
            System.out.print("Enter Address: ");
            String address = sc.nextLine();

            Citizen c = new Citizen(id, name, address);
            citizens.add(c);
            System.out.println("Citizen registered successfully!");
        } catch (InputMismatchException e) {
            System.out.println("Invalid input! Registration failed.");
            sc.nextLine();
        }
    }

    // ======================= Submit Service Request =======================
    static void submitRequest() {
        if (citizens.isEmpty()) {
            System.out.println("No citizens registered! Please register first.");
            return;
        }

        System.out.println("Select Citizen by ID:");
        for (Citizen c : citizens) {
            System.out.println(c.getCitizenId() + " - " + c.getName());
        }

        try {
            int cid = sc.nextInt();
            Citizen selectedCitizen = null;
            for (Citizen c : citizens) {
                if (c.getCitizenId() == cid) {
                    selectedCitizen = c;
                    break;
                }
            }
            if (selectedCitizen == null) {
                System.out.println("Citizen not found!");
                return;
            }

            System.out.println("Select Service:");
            System.out.println("1. Water Service");
            System.out.println("2. Electricity Service");
            System.out.println("3. Birth Certificate Service");
            int sChoice = sc.nextInt();

            Service service = switch (sChoice) {
                case 1 -> new WaterService(101);
                case 2 -> new ElectricityService(102);
                case 3 -> new BirthCertificateService(103);
                default -> null;
            };

            if (service == null) {
                System.out.println("Invalid service choice!");
                return;
            }

            ServiceRequest sr = new ServiceRequest(selectedCitizen, service);
            requests.add(sr);
            System.out.println("Service request submitted successfully!");
        } catch (InputMismatchException e) {
            System.out.println("Invalid input! Request submission failed.");
            sc.nextLine();
        }
    }

    // ======================= Process Requests =======================
    static void processRequests() {
        if (requests.isEmpty()) {
            System.out.println("No requests to process!");
            return;
        }

        System.out.println("Processing all pending requests...");
        for (ServiceRequest r : requests) {
            r.process();
        }
    }

    // ======================= View Requests =======================
    static void viewRequests() {
        if (requests.isEmpty()) {
            System.out.println("No requests submitted yet!");
            return;
        }

        System.out.println("===== All Service Requests =====");
        for (ServiceRequest r : requests) {
            r.showStatus();
        }
    }
}
