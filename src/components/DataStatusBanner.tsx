import { useAppData } from "../state/AppDataContext";

export function DataStatusBanner() {
  const { isLoading, error } = useAppData();

  if (!isLoading && !error) {
    return null;
  }

  return (
    <div className={error ? "status-banner status-banner-error" : "status-banner"}>
      {error ?? "Loading Panchayat data from the API..."}
    </div>
  );
}
