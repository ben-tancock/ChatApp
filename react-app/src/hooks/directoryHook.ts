// filepath: src/hooks/useUsers.ts
import { useState, useEffect } from "react";
import { fetchDirectories } from "../api/Directories"
import { User } from "@/types/types";

export function useDirectories(filename: string) {
  const [directories, setDirectories] = useState([]);
  const [loadingDirs, setLoading] = useState(true);
  const [errorDirs, setError] = useState<string | null>(null);

  const encodedFilename = encodeURIComponent(filename); // Encode the filename
  useEffect(() => {
	fetchDirectories(encodedFilename)
	  .then((data) => {
		setDirectories(data);
		setLoading(false);
	  })
	  .catch((err) => {
		setError(err.message);
		setLoading(false);
	  });
  }, [encodedFilename]);

  return { directories, loadingDirs, errorDirs };
}