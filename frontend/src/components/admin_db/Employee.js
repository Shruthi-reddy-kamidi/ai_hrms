// Employee interface definition
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const initialEmployeeState = {
    emp_name: '',
    emp_email: '',
    emp_phone: '',
    emp_address: '',
    emp_dob: '',
    emp_blood_group: '',
    joining_date: new Date().toISOString().split('T')[0]
};