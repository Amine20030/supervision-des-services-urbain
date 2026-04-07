import { Report } from '../types';
import { mockReports } from './mockData';

// Simulate network delay between 500ms and 1500ms
const delay = () => new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

let reportsDb = [...mockReports];

export const fetchReports = async (): Promise<Report[]> => {
  await delay();
  return reportsDb.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const fetchReportById = async (id: string): Promise<Report | undefined> => {
  await delay();
  return reportsDb.find(r => r.id === id);
};

export const createReport = async (data: Omit<Report, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'votes'>): Promise<Report> => {
  await delay();
  const newReport: Report = {
    ...data,
    id: `RPT-${Math.floor(Math.random() * 10000)}`,
    status: 'pending',
    votes: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  reportsDb.push(newReport);
  return newReport;
};
