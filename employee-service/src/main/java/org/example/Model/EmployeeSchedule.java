package org.example.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "employee_schedules")
public class EmployeeSchedule {

    @Id
    private String employeeId;

    private boolean mondayOffice;
    private boolean tuesdayOffice;
    private boolean wednesdayOffice;
    private boolean thursdayOffice;
    private boolean fridayOffice;

    public EmployeeSchedule() {}

    public void setDay(String day, boolean isOffice) {
        switch (day) {
            case "mondayOffice" -> this.mondayOffice = isOffice;
            case "tuesdayOffice" -> this.tuesdayOffice = isOffice;
            case "wednesdayOffice" -> this.wednesdayOffice = isOffice;
            case "thursdayOffice" -> this.thursdayOffice = isOffice;
            case "fridayOffice" -> this.fridayOffice = isOffice;
        }
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public boolean isMondayOffice() {
        return mondayOffice;
    }

    public void setMondayOffice(boolean mondayOffice) {
        this.mondayOffice = mondayOffice;
    }

    public boolean isTuesdayOffice() {
        return tuesdayOffice;
    }

    public void setTuesdayOffice(boolean tuesdayOffice) {
        this.tuesdayOffice = tuesdayOffice;
    }

    public boolean isWednesdayOffice() {
        return wednesdayOffice;
    }

    public void setWednesdayOffice(boolean wednesdayOffice) {
        this.wednesdayOffice = wednesdayOffice;
    }

    public boolean isThursdayOffice() {
        return thursdayOffice;
    }

    public void setThursdayOffice(boolean thursdayOffice) {
        this.thursdayOffice = thursdayOffice;
    }

    public boolean isFridayOffice() {
        return fridayOffice;
    }

    public void setFridayOffice(boolean fridayOffice) {
        this.fridayOffice = fridayOffice;
    }
}