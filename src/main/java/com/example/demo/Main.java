package com.example.demo;
import java.util.Scanner;
import java.util.List;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean running = true;
        while (running) {
            System.out.println("\n Pet Adoption System");
            System.out.println("1. Add a pet");
            System.out.println("2. List of all pets");
            System.out.println("3. Update the age of the pet");
            System.out.println("4. Remove the pet");
            System.out.println("5. Add an adopter");
            System.out.println("0. Output");
            System.out.print("Selection: ");
            int cmd = sc.nextInt();
            sc.nextLine();
            switch (cmd) {
                case 1:
                    System.out.print("Name: "); String name = sc.nextLine();
                    System.out.print("Species: "); String spec = sc.nextLine();
                    System.out.print("Age: "); int age = sc.nextInt();
                    System.out.print("Shelter ID: "); int sId = sc.nextInt();
                    sc.nextLine();
                    System.out.print("Description: "); String desc = sc.nextLine();
                    pet_adoption.addPet(name, spec, age, sId, desc);
                    System.out.println("Done!");
                    break;
                case 2:
                    List<Pet> list = pet_adoption.getAllPets();
                    list.forEach(Pet::displayInfo);
                    break;
                case 3:
                    System.out.print("Pet ID: "); int idUp = sc.nextInt();
                    System.out.print("New age: "); int newA = sc.nextInt();
                    System.out.print("New Description"); String newD = sc.nextLine();
                    pet_adoption.updatePetFull(idUp, newA, newD);
                    break;
                case 4:
                    System.out.print("Delete ID: "); int idDel = sc.nextInt();
                    pet_adoption.deletePet(idDel);
                    break;
                case 5:
                    System.out.print("Adopter full name: "); String fName = sc.nextLine();
                    System.out.print("Phone number: "); String phone = sc.nextLine();
                    pet_adoption.addAdopter(fName, phone);
                    System.out.println("Adopter is saved in the database!");
                    break;
                case 0:
                    running = false;
                    break;
            }
        }
        sc.close();
    }
}