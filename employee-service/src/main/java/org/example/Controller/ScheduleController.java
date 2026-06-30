package org.example.Controller;

import org.example.Model.EmployeeSchedule;
import org.example.Repository.ScheduleRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:5173") // Permite apeluri din React
public class ScheduleController {

    private final ScheduleRepository scheduleRepository;

    public ScheduleController(ScheduleRepository scheduleRepository) {
        this.scheduleRepository = scheduleRepository;
    }

    @PatchMapping("/{employeeId}/schedule")
    public ResponseEntity<Void> toggleDay(
            @PathVariable("employeeId") String employeeId,
            @RequestParam("day") String day,
            @RequestParam("isOffice") boolean isOffice) {

        EmployeeSchedule schedule = scheduleRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        schedule.setDay(day, isOffice);
        scheduleRepository.save(schedule);

        return ResponseEntity.ok().build();
    }

    @PostMapping("/{employeeId}/schedule")
    public ResponseEntity<Void> createEmptySchedule(
            @PathVariable("employeeId") String employeeId) {

        if (scheduleRepository.existsById(employeeId)) {
            return ResponseEntity.badRequest().build();
        }

        EmployeeSchedule newSchedule = new EmployeeSchedule();
        newSchedule.setEmployeeId(employeeId);
        // Zilele rămân default (false = remote)

        scheduleRepository.save(newSchedule);
        return ResponseEntity.ok().build();
    }
}