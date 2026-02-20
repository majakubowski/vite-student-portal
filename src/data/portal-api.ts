import { TASKS, ENQUIRIES, APPOINTMENTS, APPLICATIONS } from './portal-data';
import type { Task, Enquiry, Appointment, Application } from './portal-data';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchTasks = async (): Promise<Task[]> => {
    await delay(500);
    return TASKS;
};

export const fetchEnquiries = async (): Promise<Enquiry[]> => {
    await delay(500);
    return ENQUIRIES;
};

export const fetchAppointments = async (): Promise<Appointment[]> => {
    await delay(500);
    return APPOINTMENTS;
};

export const fetchProgrammes = async (): Promise<Application[]> => {
    await delay(500);
    return APPLICATIONS;
};
