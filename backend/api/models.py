from django.db import models

class Department(models.Model):
    name = models.CharField(max_length=100, unique=True)
    location = models.CharField(max_length=150)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name

class Role(models.Model):
    role_name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.role_name

class Employee(models.Model):
    employee_id = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    designation = models.CharField(max_length=100)
    department = models.CharField(max_length=100)  # Stores department name for simplicity
    role = models.CharField(max_length=100)        # Stores role name for simplicity
    salary = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, default='Active')  # Active/Inactive
    joining_date = models.DateField()

    def __str__(self):
        return self.name

class Attendance(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='attendances')
    date = models.DateField()
    status = models.CharField(max_length=20)  # Present, Absent, Leave
    worked_hours = models.DecimalField(max_digits=5, decimal_places=2, default=0.0)
    check_in = models.TimeField(blank=True, null=True)
    check_out = models.TimeField(blank=True, null=True)

    class Meta:
        unique_together = ('employee', 'date')

class Leave(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='leaves')
    leave_type = models.CharField(max_length=50)  # Casual Leave, Sick Leave, etc.
    from_date = models.DateField()
    to_date = models.DateField()
    number_of_days = models.IntegerField(default=1)
    reason = models.TextField()
    status = models.CharField(max_length=20, default='Pending')  # Pending, Approved, Rejected

class Task(models.Model):
    title = models.CharField(max_length=150)
    description = models.TextField()
    assigned_to = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='tasks')
    deadline = models.DateField()
    status = models.CharField(max_length=20, default='Pending')  # Pending, Completed
    worked_hours = models.DecimalField(max_digits=6, decimal_places=2, default=0.0)  # Extra hours worked
    completed_at = models.DateField(blank=True, null=True)
    bonus = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    deduction = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)

class Payroll(models.Model):
    employee = models.ForeignKey(Employee, on_delete=models.CASCADE, related_name='payrolls')
    month = models.CharField(max_length=20)
    year = models.IntegerField()
    basic_salary = models.DecimalField(max_digits=12, decimal_places=2)
    bonus = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    deduction = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    net_salary = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=25, default='Draft')  # Draft, Processed, Paid

    class Meta:
        unique_together = ('employee', 'month', 'year')
