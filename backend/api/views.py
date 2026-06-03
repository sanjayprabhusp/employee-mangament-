import json
from datetime import datetime, date, timedelta
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db.models import Sum, Count
from .models import Department, Role, Employee, Attendance, Leave, Task, Payroll

# Helper to check RBAC role from request headers
def check_role(request, allowed_roles):
    # Default to admin for easier testing/simulation if header not present
    user_role = request.headers.get('x-user-role', 'admin').lower()
    return user_role in [role.lower() for role in allowed_roles]

# Automatic Database Seeder
def seed_database_if_empty():
    if Employee.objects.count() == 0:
        # Create departments
        it, _ = Department.objects.get_or_create(name="IT", location="Madurai", description="Information Technology")
        hr, _ = Department.objects.get_or_create(name="HR", location="Bengaluru", description="Human Resources")
        dm, _ = Department.objects.get_or_create(name="Digital Marketing", location="Chennai", description="Digital Marketing & SEO")
        exec_dept, _ = Department.objects.get_or_create(name="Executive Office", location="Gobichettipalayam", description="Executive Management")

        # Create roles
        web_dev_role, _ = Role.objects.get_or_create(role_name="Web Developer", description="Builds web applications")
        ceo_role, _ = Role.objects.get_or_create(role_name="Chief Executive Officer", description="Company Leader")
        designer_role, _ = Role.objects.get_or_create(role_name="UI/UX Designer", description="Designs user experiences")
        backend_role, _ = Role.objects.get_or_create(role_name="Backend Engineer", description="Builds APIs and backend services")
        hr_role, _ = Role.objects.get_or_create(role_name="HR Manager", description="Handles employee onboarding and leaves")

        # Create employees based on user data
        e1 = Employee.objects.create(
            employee_id="EMP001",
            name="Sanjay Prabhu",
            email="sanjay@thiran360ai.com",
            phone="9952530805",
            address="94 Amathaisolai Nagar, Madurai",
            designation="Web Developer",
            department="IT",
            role="Web Developer",
            salary=75000.00,
            status="Active",
            joining_date="2026-01-15"
        )
        e2 = Employee.objects.create(
            employee_id="EMP002",
            name="Maanickavasagar G",
            email="maanickam@thiran360ai.com",
            phone="9876543210",
            address="12 Main Street, Gobichettipalayam",
            designation="Chief Executive Officer",
            department="Executive Office",
            role="Chief Executive Officer",
            salary=250000.00,
            status="Active",
            joining_date="2024-05-01"
        )
        e3 = Employee.objects.create(
            employee_id="EMP003",
            name="Priya Sharma",
            email="priya@thiran360ai.com",
            phone="9123456780",
            address="45 Tech Park Avenue, Chennai",
            designation="UI/UX Designer",
            department="Digital Marketing",
            role="UI/UX Designer",
            salary=65000.00,
            status="Active",
            joining_date="2025-10-10"
        )

        # Create mock attendance for the last 5 days
        today = date.today()
        for i in range(5):
            d = today - timedelta(days=i)
            Attendance.objects.create(employee=e1, date=d, status="Present", worked_hours=8.5)
            Attendance.objects.create(employee=e2, date=d, status="Present", worked_hours=8.0)
            Attendance.objects.create(employee=e3, date=d, status="Present", worked_hours=7.5)

        # Create mock tasks
        t1 = Task.objects.create(
            title="Design Dashboard UI",
            description="Create Glassmorphism and Minimalist UI designs for main screens",
            assigned_to=e3,
            deadline=today - timedelta(days=1),
            status="Completed",
            worked_hours=5.0,
            completed_at=today - timedelta(days=1),
            bonus=2000.00
        )
        t2 = Task.objects.create(
            title="Integrate Django APIs",
            description="Integrate FBV endpoints with Recharts components",
            assigned_to=e1,
            deadline=today + timedelta(days=3),
            status="Pending"
        )

        # Create mock payroll
        Payroll.objects.create(
            employee=e1,
            month="June",
            year=2026,
            basic_salary=e1.salary,
            bonus=0.0,
            deduction=0.0,
            net_salary=e1.salary,
            status="Paid"
        )
        Payroll.objects.create(
            employee=e3,
            month="June",
            year=2026,
            basic_salary=e3.salary,
            bonus=2000.0,
            deduction=0.0,
            net_salary=e3.salary + 2000,
            status="Processed"
        )

# ----------------- DEPARTMENTS CRUD -----------------
@csrf_exempt
def departments_list(request):
    seed_database_if_empty()
    if request.method == 'GET':
        depts = Department.objects.all()
        data = [{"id": d.id, "name": d.name, "location": d.location, "description": d.description} for d in depts]
        return JsonResponse({"status": "success", "data": data})

    elif request.method == 'POST':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        try:
            body = json.loads(request.body)
            dept = Department.objects.create(
                name=body.get('name'),
                location=body.get('location'),
                description=body.get('description', '')
            )
            return JsonResponse({
                "status": "success",
                "data": {"id": dept.id, "name": dept.name, "location": dept.location, "description": dept.description}
            }, status=201)
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

@csrf_exempt
def department_detail(request, pk):
    dept = get_object_or_404(Department, pk=pk)
    if request.method == 'GET':
        return JsonResponse({
            "status": "success",
            "data": {"id": dept.id, "name": dept.name, "location": dept.location, "description": dept.description}
        })

    elif request.method in ['PUT', 'POST']:  # React puts data via POST sometimes
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        try:
            body = json.loads(request.body)
            dept.name = body.get('name', dept.name)
            dept.location = body.get('location', dept.location)
            dept.description = body.get('description', dept.description)
            dept.save()
            return JsonResponse({
                "status": "success",
                "data": {"id": dept.id, "name": dept.name, "location": dept.location, "description": dept.description}
            })
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

    elif request.method == 'DELETE':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        dept.delete()
        return JsonResponse({"status": "success", "message": "Department deleted"})

# ----------------- ROLES CRUD -----------------
@csrf_exempt
def roles_list(request):
    seed_database_if_empty()
    if request.method == 'GET':
        roles = Role.objects.all()
        data = [{"id": r.id, "role_name": r.role_name, "description": r.description} for r in roles]
        return JsonResponse({"status": "success", "data": data})

    elif request.method == 'POST':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        try:
            body = json.loads(request.body)
            role = Role.objects.create(
                role_name=body.get('role_name'),
                description=body.get('description', '')
            )
            return JsonResponse({
                "status": "success",
                "data": {"id": role.id, "role_name": role.role_name, "description": role.description}
            }, status=201)
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

@csrf_exempt
def role_detail(request, pk):
    role = get_object_or_404(Role, pk=pk)
    if request.method == 'GET':
        return JsonResponse({
            "status": "success",
            "data": {"id": role.id, "role_name": role.role_name, "description": role.description}
        })

    elif request.method in ['PUT', 'POST']:
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        try:
            body = json.loads(request.body)
            role.role_name = body.get('role_name', role.role_name)
            role.description = body.get('description', role.description)
            role.save()
            return JsonResponse({
                "status": "success",
                "data": {"id": role.id, "role_name": role.role_name, "description": role.description}
            })
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

    elif request.method == 'DELETE':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        role.delete()
        return JsonResponse({"status": "success", "message": "Role deleted"})

# ----------------- EMPLOYEES CRUD & SEARCH -----------------
@csrf_exempt
def employees_list(request):
    seed_database_if_empty()
    if request.method == 'GET':
        employees = Employee.objects.all()
        data = [{
            "id": e.id, "employee_id": e.employee_id, "name": e.name, "email": e.email,
            "phone": e.phone, "address": e.address, "designation": e.designation,
            "department": e.department, "role": e.role, "salary": str(e.salary),
            "status": e.status, "joining_date": str(e.joining_date)
        } for e in employees]
        return JsonResponse({"status": "success", "count": len(data), "data": data})

    elif request.method == 'POST':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        try:
            body = json.loads(request.body)
            e = Employee.objects.create(
                employee_id=body.get('employee_id'),
                name=body.get('name'),
                email=body.get('email'),
                phone=body.get('phone', ''),
                address=body.get('address', ''),
                designation=body.get('designation'),
                department=body.get('department'),
                role=body.get('role'),
                salary=body.get('salary'),
                status=body.get('status', 'Active'),
                joining_date=body.get('joining_date', date.today().isoformat())
            )
            # Auto-create a Draft payroll record for the new employee
            Payroll.objects.create(
                employee=e,
                month="June",
                year=2026,
                basic_salary=e.salary,
                bonus=0.00,
                deduction=0.00,
                net_salary=e.salary,
                status="Draft"
            )
            return JsonResponse({
                "status": "success",
                "data": {"id": e.id, "employee_id": e.employee_id, "name": e.name}
            }, status=201)
        except Exception as err:
            return JsonResponse({"status": "error", "message": str(err)}, status=400)

@csrf_exempt
def employee_detail(request, pk):
    e = get_object_or_404(Employee, pk=pk)
    if request.method == 'GET':
        return JsonResponse({
            "status": "success",
            "data": {
                "id": e.id, "employee_id": e.employee_id, "name": e.name, "email": e.email,
                "phone": e.phone, "address": e.address, "designation": e.designation,
                "department": e.department, "role": e.role, "salary": str(e.salary),
                "status": e.status, "joining_date": str(e.joining_date)
            }
        })

    elif request.method in ['PUT', 'POST']:
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        try:
            body = json.loads(request.body)
            e.employee_id = body.get('employee_id', e.employee_id)
            e.name = body.get('name', e.name)
            e.email = body.get('email', e.email)
            e.phone = body.get('phone', e.phone)
            e.address = body.get('address', e.address)
            e.designation = body.get('designation', e.designation)
            e.department = body.get('department', e.department)
            e.role = body.get('role', e.role)
            e.salary = body.get('salary', e.salary)
            e.status = body.get('status', e.status)
            e.joining_date = body.get('joining_date', e.joining_date)
            e.save()
            return JsonResponse({"status": "success", "data": {"id": e.id, "name": e.name}})
        except Exception as err:
            return JsonResponse({"status": "error", "message": str(err)}, status=400)

    elif request.method == 'DELETE':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Admin clearance required"}, status=403)
        e.delete()
        return JsonResponse({"status": "success", "message": "Employee deleted"})

def employee_search(request):
    seed_database_if_empty()
    queryset = Employee.objects.all()
    name = request.GET.get('name', '')
    department = request.GET.get('department', '')
    role = request.GET.get('role', '')

    if name:
        queryset = queryset.filter(name__icontains=name)
    if department:
        queryset = queryset.filter(department__icontains=department)
    if role:
        queryset = queryset.filter(role__icontains=role)

    data = [{
        "id": e.id, "employee_id": e.employee_id, "name": e.name, "email": e.email,
        "designation": e.designation, "department": e.department, "role": e.role,
        "status": e.status
    } for e in queryset]
    return JsonResponse({"status": "success", "count": len(data), "data": data})

# ----------------- MONTHLY DASHBOARD -----------------
def monthly_dashboard(request):
    seed_database_if_empty()
    total_emps = Employee.objects.count()
    
    # Calculate attendance counts
    today = date.today()
    present_today = Attendance.objects.filter(date=today, status='Present').count()
    absent_today = Attendance.objects.filter(date=today, status='Absent').count()
    
    # Fallback to monthly averages if no records today
    if present_today == 0 and absent_today == 0:
        present_today = Attendance.objects.filter(status='Present').count()
        absent_today = Attendance.objects.filter(status='Absent').count()

    total_tasks = Task.objects.count()
    completed_tasks = Task.objects.filter(status='Completed').count()
    pending_tasks = Task.objects.filter(status='Pending').count()

    # Sum basic salaries and active bonuses/deductions
    payroll_sums = Payroll.objects.filter(month="June", year=2026).aggregate(
        total_payroll=Sum('basic_salary'),
        total_bonus=Sum('bonus'),
        total_deduction=Sum('deduction')
    )

    total_payroll_generated = payroll_sums['total_payroll'] or 0.00
    total_bonus_distributed = payroll_sums['total_bonus'] or 0.00
    total_deductions_applied = payroll_sums['total_deduction'] or 0.00

    completion_rate = (completed_tasks / total_tasks * 100) if total_tasks > 0 else 0

    return JsonResponse({
        "status": "success",
        "data": {
            "month": "June 2026",
            "employees": {
                "total": total_emps,
                "present_this_month": present_today,
                "absent_this_month": absent_today
            },
            "tasks": {
                "total": total_tasks,
                "completed": completed_tasks,
                "pending": pending_tasks,
                "completion_rate": completion_rate
            },
            "payroll": {
                "total_payroll_generated": float(total_payroll_generated),
                "total_bonus_distributed": float(total_bonus_distributed),
                "total_deductions_applied": float(total_deductions_applied)
            }
        }
    })

# ----------------- TOP PERFORMERS -----------------
def top_performers(request):
    seed_database_if_empty()
    # Annotate employee with their completed task count and total bonus earned
    performers = Employee.objects.annotate(
        completed_count=Count('tasks', filter=models.Q(tasks__status='Completed')),
        total_count=Count('tasks'),
        bonus_earned=Sum('tasks__bonus')
    ).order_by('-completed_count')[:5]

    data = []
    for emp in performers:
        comp_rate = (emp.completed_count / emp.total_count * 100) if emp.total_count > 0 else 0
        data.append({
            "employee_id": emp.id,
            "name": emp.name,
            "department": emp.department,
            "designation": emp.designation,
            "completed_tasks": emp.completed_count,
            "total_tasks": emp.total_count,
            "completion_rate": comp_rate,
            "total_bonus_earned": float(emp.bonus_earned or 0.00)
        })
    return JsonResponse({"status": "success", "data": data})

# ----------------- TASK COMPLETION SYSTEM -----------------
@csrf_exempt
def complete_task(request, pk):
    # Employee/Admin can complete task
    task = get_object_or_404(Task, pk=pk)
    task.status = 'Completed'
    task.completed_at = date.today()
    task.save()
    return JsonResponse({"status": "success", "message": f"Task '{task.title}' completed"})

# ----------------- BONUS AND DEDUCTION SYSTEM -----------------
@csrf_exempt
def assign_bonus_deduction(request, pk):
    # Only Admin can manage bonus/deductions
    if not check_role(request, ['admin']):
        return JsonResponse({"status": "error", "message": "Admin authorization required"}, status=403)
        
    task = get_object_or_404(Task, pk=pk)
    if request.method == 'POST':
        try:
            body = json.loads(request.body)
            bonus_amt = float(body.get('bonus', 0.00))
            deduct_amt = float(body.get('deduction', 0.00))

            task.bonus = bonus_amt
            task.deduction = deduct_amt
            task.save()

            # Recalculate monthly payroll for the assigned employee
            payroll, _ = Payroll.objects.get_or_create(
                employee=task.assigned_to,
                month="June",
                year=2026,
                defaults={'basic_salary': task.assigned_to.salary, 'net_salary': task.assigned_to.salary}
            )

            # Sum all bonuses and deductions for the employee's tasks in this month
            all_tasks = Task.objects.filter(assigned_to=task.assigned_to)
            total_bonus = all_tasks.aggregate(Sum('bonus'))['bonus__sum'] or 0.00
            total_deduct = all_tasks.aggregate(Sum('deduction'))['deduction__sum'] or 0.00

            payroll.bonus = total_bonus
            payroll.deduction = total_deduct
            payroll.net_salary = payroll.basic_salary + payroll.bonus - payroll.deduction
            payroll.save()

            return JsonResponse({
                "status": "success",
                "message": "Compensation variables recalculated successfully",
                "data": {
                    "bonus": float(payroll.bonus),
                    "deduction": float(payroll.deduction),
                    "net_salary": float(payroll.net_salary)
                }
            })
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

# ----------------- TASK DASHBOARD -----------------
def task_dashboard(request):
    seed_database_if_empty()
    total_tasks = Task.objects.count()
    completed_tasks = Task.objects.filter(status='Completed').count()
    pending_tasks = Task.objects.filter(status='Pending').count()

    finance = Task.objects.aggregate(
        total_bonus=Sum('bonus'),
        total_deduction=Sum('deduction')
    )

    return JsonResponse({
        "status": "success",
        "data": {
            "total_tasks": total_tasks,
            "completed_tasks": completed_tasks,
            "pending_tasks": pending_tasks,
            "total_bonus_distributed": float(finance['total_bonus'] or 0.00),
            "total_deductions_applied": float(finance['total_deduction'] or 0.00)
        }
    })

# ----------------- PAYROLL REPORT -----------------
def payroll_report(request, employee_id):
    seed_database_if_empty()
    employee = get_object_or_404(Employee, pk=employee_id)
    history = Payroll.objects.filter(employee=employee).order_by('-year', '-month')

    records = []
    for pay in history:
        records.append({
            "id": pay.id,
            "month": pay.month,
            "year": pay.year,
            "basic_salary": float(pay.basic_salary),
            "bonus": float(pay.bonus),
            "deduction": float(pay.deduction),
            "net_salary": float(pay.net_salary),
            "status": pay.status
        })

    return JsonResponse({
        "status": "success",
        "employee": employee.name,
        "history": records
    })

# Generic list handlers for Task, Attendance, Leave, Payroll
@csrf_exempt
def tasks_list(request):
    seed_database_if_empty()
    if request.method == 'GET':
        tasks = Task.objects.all()
        data = [{
            "id": t.id, "title": t.title, "description": t.description,
            "employee_id": t.assigned_to.id, "assigned_to": t.assigned_to.name,
            "deadline": str(t.deadline), "status": t.status, "worked_hours": float(t.worked_hours),
            "bonus_amount": float(t.bonus), "deduction_amount": float(t.deduction)
        } for t in tasks]
        return JsonResponse({"status": "success", "data": data})
    elif request.method == 'POST':
        if not check_role(request, ['admin', 'manager']):
            return JsonResponse({"status": "error", "message": "Unauthorized"}, status=403)
        try:
            body = json.loads(request.body)
            emp = get_object_or_404(Employee, pk=body.get('employee_id'))
            t = Task.objects.create(
                title=body.get('title'),
                description=body.get('description'),
                assigned_to=emp,
                deadline=body.get('deadline'),
                status='Pending'
            )
            return JsonResponse({"status": "success", "data": {"id": t.id, "title": t.title}}, status=201)
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

@csrf_exempt
def attendance_list(request):
    seed_database_if_empty()
    if request.method == 'GET':
        records = Attendance.objects.all().order_by('-date')
        data = [{
            "id": r.id, "employee_id": r.employee.id, "employee": r.employee.name,
            "date": str(r.date), "status": r.status, "worked_hours": float(r.worked_hours),
            "check_in": str(r.check_in) if r.check_in else "", "check_out": str(r.check_out) if r.check_out else ""
        } for r in records]
        return JsonResponse({"status": "success", "data": data})
    elif request.method == 'POST':
        try:
            body = json.loads(request.body)
            emp = get_object_or_404(Employee, pk=body.get('employee_id'))
            att, _ = Attendance.objects.update_or_create(
                employee=emp,
                date=body.get('date', date.today().isoformat()),
                defaults={
                    'status': body.get('status', 'Present'),
                    'worked_hours': body.get('worked_hours', 8.0),
                    'check_in': body.get('check_in', '09:00:00'),
                    'check_out': body.get('check_out', '17:00:00')
                }
            )
            return JsonResponse({"status": "success", "message": "Attendance registered"})
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

@csrf_exempt
def leaves_list(request):
    if request.method == 'GET':
        leaves = Leave.objects.all().order_by('-from_date')
        data = [{
            "id": l.id, "employee_id": l.employee.id, "employee": l.employee.name,
            "leave_type": l.leave_type, "from_date": str(l.from_date), "to_date": str(l.to_date),
            "number_of_days": l.number_of_days, "reason": l.reason, "status": l.status
        } for l in leaves]
        return JsonResponse({"status": "success", "data": data})
    elif request.method == 'POST':
        try:
            body = json.loads(request.body)
            emp = get_object_or_404(Employee, pk=body.get('employee_id'))
            l = Leave.objects.create(
                employee=emp,
                leave_type=body.get('leave_type'),
                from_date=body.get('from_date'),
                to_date=body.get('to_date'),
                number_of_days=body.get('number_of_days', 1),
                reason=body.get('reason'),
                status='Pending'
            )
            return JsonResponse({"status": "success", "data": {"id": l.id, "status": l.status}}, status=201)
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

@csrf_exempt
def leave_approve(request, pk):
    if not check_role(request, ['admin', 'manager']):
        return JsonResponse({"status": "error", "message": "Unauthorized"}, status=403)
    leave = get_object_or_404(Leave, pk=pk)
    if request.method == 'POST':
        try:
            body = json.loads(request.body)
            leave.status = body.get('status', 'Approved') # Approved or Rejected
            leave.save()
            return JsonResponse({"status": "success", "message": f"Leave status updated to {leave.status}"})
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)

@csrf_exempt
def payroll_list(request):
    seed_database_if_empty()
    if request.method == 'GET':
        records = Payroll.objects.all().order_by('-year', '-month')
        data = [{
            "id": p.id, "employee_id": p.employee.id, "employee": p.employee.name,
            "month": p.month, "year": p.year, "basic_salary": float(p.basic_salary),
            "bonus": float(p.bonus), "deduction": float(p.deduction), "net_salary": float(p.net_salary),
            "status": p.status
        } for p in records]
        return JsonResponse({"status": "success", "data": data})
    elif request.method == 'POST':
        if not check_role(request, ['admin']):
            return JsonResponse({"status": "error", "message": "Unauthorized"}, status=403)
        try:
            body = json.loads(request.body)
            emp = get_object_or_404(Employee, pk=body.get('employee_id'))
            p, _ = Payroll.objects.update_or_create(
                employee=emp,
                month=body.get('month', 'June'),
                year=body.get('year', 2026),
                defaults={
                    'basic_salary': emp.salary,
                    'bonus': body.get('bonus', 0.00),
                    'deduction': body.get('deduction', 0.00),
                    'net_salary': emp.salary + float(body.get('bonus', 0.00)) - float(body.get('deduction', 0.00)),
                    'status': body.get('status', 'Draft')
                }
            )
            return JsonResponse({"status": "success", "message": "Payroll sheet generated"})
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=400)
