import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import {
  createComplaint as createComplaintRequest,
  deleteComplaint as deleteComplaintRequest,
  fetchBootstrap,
  NewComplaintInput,
  UpdateComplaintInput,
  updateComplaint as updateComplaintRequest,
  updateComplaintStatus as updateComplaintStatusRequest,
} from "../lib/api";
import { Amenity, Complaint, ComplaintCategory, Notice } from "../types";
import { ComplaintStatus } from "../types";
import { useAuth } from "./AuthContext";

interface AppDataContextValue {
  complaintCategories: ComplaintCategory[];
  complaints: Complaint[];
  amenities: Amenity[];
  notices: Notice[];
  isLoading: boolean;
  error: string | null;
  createComplaint: (input: NewComplaintInput) => Promise<void>;
  updateComplaintStatus: (
    complaintId: string,
    status: ComplaintStatus,
    note: string,
  ) => Promise<void>;
  updateComplaint: (complaintId: string, input: UpdateComplaintInput) => Promise<void>;
  deleteComplaint: (complaintId: string) => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: PropsWithChildren) {
  const { sessionUser } = useAuth();
  const [complaintCategories, setComplaintCategories] = useState<ComplaintCategory[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadBootstrap() {
      try {
        setIsLoading(true);
        const payload = await fetchBootstrap();

        if (!isMounted) {
          return;
        }

        setComplaintCategories(payload.complaintCategories);
        setComplaints(payload.complaints);
        setAmenities(payload.amenities);
        setNotices(payload.notices);
        setError(null);
      } catch (loadError) {
        if (!isMounted) {
          return;
        }

        setError("Unable to reach the API. Start the backend with `npm run dev:server`.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadBootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  async function createComplaint(input: NewComplaintInput) {
    const complaint = await createComplaintRequest(input);
    setComplaints((current) => [complaint, ...current]);
  }

  async function updateComplaintStatus(
    complaintId: string,
    status: ComplaintStatus,
    note: string,
  ) {
    const updatedComplaint = await updateComplaintStatusRequest(
      complaintId,
      status,
      note,
      sessionUser,
    );

    setComplaints((current) =>
      current.map((item) => (item.id === updatedComplaint.id ? updatedComplaint : item)),
    );
  }

  async function updateComplaint(complaintId: string, input: UpdateComplaintInput) {
    const updatedComplaint = await updateComplaintRequest(
      complaintId,
      input,
      sessionUser,
    );

    setComplaints((current) =>
      current.map((item) => (item.id === updatedComplaint.id ? updatedComplaint : item)),
    );
  }

  async function deleteComplaint(complaintId: string) {
    await deleteComplaintRequest(complaintId, sessionUser);
    setComplaints((current) => current.filter((item) => item.id !== complaintId));
  }

  return (
    <AppDataContext.Provider
      value={{
        complaintCategories,
        complaints,
        amenities,
        notices,
        isLoading,
        error,
        createComplaint,
        updateComplaintStatus,
        updateComplaint,
        deleteComplaint,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider");
  }

  return context;
}
