import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {
  ContactMessage,
  Job,
  JobAlertSubscription,
  JobReport,
  RegionSlug,
  WorkerProfile,
} from '../data/types';
import {
  dataService,
  getAlertsSync,
  getJobsSync,
  getReportsSync,
  getWorkersSync,
} from '../services/dataService';

interface AppDataContextValue {
  jobs: Job[];
  allJobs: Job[];
  workers: WorkerProfile[];
  allWorkers: WorkerProfile[];
  reports: JobReport[];
  alerts: JobAlertSubscription[];
  isLoadingJobs: boolean;
  isLoadingWorkers: boolean;
  isLoading: boolean;
  refreshData: () => Promise<void>;
  addJob: (job: Job) => Promise<void>;
  updateJob: (id: string, patch: Partial<Job>) => Promise<void>;
  deleteJob: (id: string) => Promise<void>;
  addWorker: (worker: WorkerProfile) => Promise<void>;
  updateWorker: (id: string, patch: Partial<WorkerProfile>) => Promise<void>;
  deleteWorker: (id: string) => Promise<void>;
  addReport: (report: JobReport) => Promise<void>;
  dismissReport: (reportId: string) => Promise<void>;
  resolveReportAndDeleteJob: (reportId: string, jobId: string) => Promise<void>;
  addAlert: (alert: JobAlertSubscription) => Promise<void>;
  removeAlert: (id: string) => Promise<void>;
  submitContactMessage: (msg: ContactMessage) => Promise<void>;
  getJobById: (id: string) => Job | undefined;
  getRegionJobCount: (region: RegionSlug) => number;
  verifiedEmployersCount: number;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [allJobs, setAllJobs] = useState<Job[]>(() => getJobsSync());
  const [allWorkers, setAllWorkers] = useState<WorkerProfile[]>(() =>
    getWorkersSync()
  );
  const [reports, setReports] = useState<JobReport[]>(() => getReportsSync());
  const [alerts, setAlerts] = useState<JobAlertSubscription[]>(() =>
    getAlertsSync()
  );
  const [isLoadingJobs, setIsLoadingJobs] = useState<boolean>(
    () => allJobs.length === 0
  );
  const [isLoadingWorkers, setIsLoadingWorkers] = useState<boolean>(
    () => allWorkers.length === 0
  );

  const loadAllData = useCallback(async (showSkeletons = false) => {
    if (showSkeletons) {
      setIsLoadingJobs(true);
      setIsLoadingWorkers(true);
    }
    try {
      const [j, w, r, a] = await Promise.all([
        dataService.listJobs(),
        dataService.listWorkers(),
        dataService.listReports(),
        dataService.listAlerts(),
      ]);
      setAllJobs(j);
      setAllWorkers(w);
      setReports(r);
      setAlerts(a);
    } finally {
      setIsLoadingJobs(false);
      setIsLoadingWorkers(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const syncJobs = allJobs.length > 0;
    const syncWorkers = allWorkers.length > 0;
    if (!syncJobs) setIsLoadingJobs(true);
    if (!syncWorkers) setIsLoadingWorkers(true);

    Promise.all([
      dataService.listJobs(),
      dataService.listWorkers(),
      dataService.listReports(),
      dataService.listAlerts(),
    ])
      .then(([j, w, r, a]) => {
        if (!mounted) return;
        setAllJobs(j);
        setAllWorkers(w);
        setReports(r);
        setAlerts(a);
      })
      .finally(() => {
        if (!mounted) return;
        setIsLoadingJobs(false);
        setIsLoadingWorkers(false);
      });

    return () => {
      mounted = false;
    };
    // Run once on mount; mutations update local state directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshData = useCallback(async () => {
    await loadAllData(true);
  }, [loadAllData]);

  const isLoading = isLoadingJobs || isLoadingWorkers;

  const jobs = useMemo(
    () => allJobs.filter((job) => (job.status ?? 'active') === 'active'),
    [allJobs]
  );

  const workers = useMemo(
    () =>
      allWorkers.filter((worker) => (worker.status ?? 'active') === 'active'),
    [allWorkers]
  );

  const addJob = useCallback(async (job: Job) => {
    const updated = await dataService.createJob(job);
    setAllJobs(updated);
  }, []);

  const updateJob = useCallback(async (id: string, patch: Partial<Job>) => {
    const updated = await dataService.updateJob(id, patch);
    setAllJobs(updated);
  }, []);

  const deleteJob = useCallback(async (id: string) => {
    const updated = await dataService.deleteJob(id);
    setAllJobs(updated);
  }, []);

  const addWorker = useCallback(async (worker: WorkerProfile) => {
    const updated = await dataService.createWorker(worker);
    setAllWorkers(updated);
  }, []);

  const updateWorker = useCallback(
    async (id: string, patch: Partial<WorkerProfile>) => {
      const updated = await dataService.updateWorker(id, patch);
      setAllWorkers(updated);
    },
    []
  );

  const deleteWorker = useCallback(async (id: string) => {
    const updated = await dataService.deleteWorker(id);
    setAllWorkers(updated);
  }, []);

  const addReport = useCallback(async (report: JobReport) => {
    const updated = await dataService.createReport(report);
    setReports(updated);
  }, []);

  const dismissReport = useCallback(async (reportId: string) => {
    const updated = await dataService.updateReportStatus(reportId, 'dismissed');
    setReports(updated);
  }, []);

  const resolveReportAndDeleteJob = useCallback(
    async (reportId: string, jobId: string) => {
      const [updatedJobs, updatedReports] = await Promise.all([
        dataService.deleteJob(jobId),
        dataService.updateReportStatus(reportId, 'resolved'),
      ]);
      setAllJobs(updatedJobs);
      setReports(updatedReports);
    },
    []
  );

  const addAlert = useCallback(async (alert: JobAlertSubscription) => {
    const updated = await dataService.createAlert(alert);
    setAlerts(updated);
  }, []);

  const removeAlert = useCallback(async (id: string) => {
    const updated = await dataService.deleteAlert(id);
    setAlerts(updated);
  }, []);

  const submitContactMessage = useCallback(async (msg: ContactMessage) => {
    await dataService.submitContactMessage(msg);
  }, []);

  const getJobById = useCallback(
    (id: string) => allJobs.find((job) => job.id === id),
    [allJobs]
  );

  const getRegionJobCount = useCallback(
    (region: RegionSlug) => jobs.filter((job) => job.region === region).length,
    [jobs]
  );

  const verifiedEmployersCount = useMemo(() => {
    const unique = new Set(
      jobs.filter((j) => j.verified).map((j) => j.employerName)
    );
    return unique.size;
  }, [jobs]);

  const value = useMemo(
    () => ({
      jobs,
      allJobs,
      workers,
      allWorkers,
      reports,
      alerts,
      isLoadingJobs,
      isLoadingWorkers,
      isLoading,
      refreshData,
      addJob,
      updateJob,
      deleteJob,
      addWorker,
      updateWorker,
      deleteWorker,
      addReport,
      dismissReport,
      resolveReportAndDeleteJob,
      addAlert,
      removeAlert,
      submitContactMessage,
      getJobById,
      getRegionJobCount,
      verifiedEmployersCount,
    }),
    [
      jobs,
      allJobs,
      workers,
      allWorkers,
      reports,
      alerts,
      isLoadingJobs,
      isLoadingWorkers,
      isLoading,
      refreshData,
      addJob,
      updateJob,
      deleteJob,
      addWorker,
      updateWorker,
      deleteWorker,
      addReport,
      dismissReport,
      resolveReportAndDeleteJob,
      addAlert,
      removeAlert,
      submitContactMessage,
      getJobById,
      getRegionJobCount,
      verifiedEmployersCount,
    ]
  );

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
};

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData mora biti korišten unutar AppDataProvider-a.');
  }
  return ctx;
}
