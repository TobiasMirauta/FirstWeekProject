package org.example;

import org.example.Model.EmployeeSchedule; // Folosește pachetul tău corect aici!
import org.example.Repository.ScheduleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class EmployeeApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmployeeApplication.class, args);
    }

    @Bean
    CommandLineRunner initDatabase(ScheduleRepository repository) {
        return args -> {
            if (!repository.existsById("n1")) {
                EmployeeSchedule tobiasSchedule = new EmployeeSchedule();
                tobiasSchedule.setEmployeeId("n1");

                tobiasSchedule.setDay("mondayOffice", true);
                tobiasSchedule.setDay("tuesdayOffice", true);
                tobiasSchedule.setDay("wednesdayOffice", true);
                tobiasSchedule.setDay("thursdayOffice", false);
                tobiasSchedule.setDay("fridayOffice", false);

                repository.save(tobiasSchedule);
                System.out.println("✅ Angajatul de test a fost generat cu succes în baza de date!");
            }
        };
    }
}