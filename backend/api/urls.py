from django.urls import path
from . import views

urlpatterns = [
    # Department CRUD
    path('departments/', views.departments_list, name='departments_list'),
    path('department/create/', views.departments_list, name='department_create'),  # Map create to list POST handler
    path('department/update/<int:pk>/', views.department_detail, name='department_update'),
    path('department/delete/<int:pk>/', views.department_detail, name='department_delete'),
    
    # Role CRUD
    path('roles/', views.roles_list, name='roles_list'),
    path('role/create/', views.roles_list, name='role_create'),  # Map create to list POST handler
    path('role/update/<int:pk>/', views.role_detail, name='role_update'),
    path('role/delete/<int:pk>/', views.role_detail, name='role_delete'),
    
    # Employee CRUD & Search
    path('employees/', views.employees_list, name='employees_list'),
    path('employee/<int:pk>/', views.employee_detail, name='employee_detail'),
    path('employee/search/', views.employee_search, name='employee_search'),
    
    # Dashboard metrics
    path('dashboard/monthly/', views.monthly_dashboard, name='monthly_dashboard'),
    path('top-performers/', views.top_performers, name='top_performers'),
    path('task-dashboard/', views.task_dashboard, name='task_dashboard'),
    
    # Task completion & Compensation (Multiple matches for robust mapping)
    path('task/complete/<int:pk>/', views.complete_task, name='complete_task'),
    path('task/<int:pk>/complete/', views.complete_task, name='complete_task_alt'),
    path('task/bonus-deduction/<int:pk>/', views.assign_bonus_deduction, name='assign_bonus_deduction'),
    path('task/<int:pk>/bonus-deduction/', views.assign_bonus_deduction, name='assign_bonus_deduction_alt'),
    
    # Reports
    path('report/payroll/<int:employee_id>/', views.payroll_report, name='payroll_report'),
    
    # Generic entity list handlers
    path('tasks/', views.tasks_list, name='tasks_list'),
    path('attendance/', views.attendance_list, name='attendance_list'),
    path('leaves/', views.leaves_list, name='leaves_list'),
    path('leaves/<int:pk>/approve/', views.leave_approve, name='leave_approve'),
    path('payroll/', views.payroll_list, name='payroll_list'),
]
