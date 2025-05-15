// filepath: src/hooks/useUsers.ts
import { useState, useEffect } from "react";
import { fetchDirectories } from "../api/Directories"
import { User } from "@/types/types";

export function getDirectories(filename: string) {
  const [directories, setDirectories] = useState([]);
  const [loadingDirs, setLoading] = useState(true);
  const [errorDirs, setError] = useState<string | null>(null);

  console.log("fetching directories for: " + filename);
  const encodedFilename = encodeURIComponent(filename); // Encode the filename
  useEffect(() => {
	fetchDirectories(encodedFilename)
	  .then((data) => {
		console.log("retrieved data: " + data);
		setDirectories(data);
		setLoading(false);
	  })
	  .catch((err) => {
		setError(err.message);
		setLoading(false);
	  });
  }, []);

  return { directories, loadingDirs, errorDirs };
}