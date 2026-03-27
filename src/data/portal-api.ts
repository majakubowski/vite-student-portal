import { TASKS, ENQUIRIES, APPOINTMENTS, APPLICATIONS } from './portal-data';
import type { Task, Enquiry, Appointment, Application } from './portal-data';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await fetch('/_api/pwc_contacttasks?$select=pwc_contacttaskid,pwc_name,pwc_programmename,pwc_duedate,statuscode');
  const data = await response.json();
  return data.value.map((item: any) => ({
    id: item.pwc_contacttaskid,
    programme: item.pwc_programmename,
    subject: item.pwc_name,
    dueDate: item['pwc_duedate@OData.Community.Display.V1.FormattedValue'],
    status: item['statuscode@OData.Community.Display.V1.FormattedValue'],
  }));
};

export const fetchEnquiries = async (): Promise<Enquiry[]> => {
  const response = await fetch('/_api/incidents?$select=incidentid,ticketnumber,title,_pwc_enquirytypeid_value,statuscode,createdon');
  const data = await response.json();
  return data.value.map((item: any) => ({
    id: item.incidentid,
    caseNumber: item.ticketnumber,
    topic: item.title,
    enquiryType: item['_pwc_enquirytypeid_value@OData.Community.Display.V1.FormattedValue'],
    status: item['statuscode@OData.Community.Display.V1.FormattedValue'],
    dateCreated: item['createdon@OData.Community.Display.V1.FormattedValue'],
  }));
};

export const fetchAppointments = async (): Promise<Appointment[]> => {
  const response = await fetch('/_api/pwc_contactappointments?$select=pwc_name,_pwc_appointmenttypeid_value,pwc_startdateandtime,pwc_enddateandtime,statuscode');
  const data = await response.json();
  return data.value.map((item: any) => ({
    id: item.pwc_contactappointmentid,
    appointmentId: item.pwc_name,
    type: item['_pwc_appointmenttypeid_value@OData.Community.Display.V1.FormattedValue'],
    startDate: item['pwc_startdateandtime@OData.Community.Display.V1.FormattedValue'],
    endDate: item['pwc_enddateandtime@OData.Community.Display.V1.FormattedValue'],
    status: item['statuscode@OData.Community.Display.V1.FormattedValue'],
  }));
};

export const fetchProgrammes = async (): Promise<Application[]> => {
  const response = await fetch('/_api/pwc_programmeapplications?$select=pwc_name,_pwc_programid_value,_pwc_academicperiodid_value,pwc_externalstatus,createdon');
  const data = await response.json();
  return data.value.map((item: any) => ({
    id: item.pwc_name,
    programme: item['_pwc_programid_value@OData.Community.Display.V1.FormattedValue'],
    startDate: item['_pwc_academicperiodid_value@OData.Community.Display.V1.FormattedValue'],
    status: item['pwc_externalstatus@OData.Community.Display.V1.FormattedValue'],
    createdOn: item['createdon@OData.Community.Display.V1.FormattedValue'],
    links: [
      { label: 'Details', to: '.' },
    ],
  }));
};
