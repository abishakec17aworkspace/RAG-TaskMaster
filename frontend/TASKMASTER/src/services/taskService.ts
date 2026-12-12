
import * as SecureStore from "expo-secure-store";
import API_BASE_URL from "@/services/api";

export interface CreateTaskPayload {
  title: string;
  description: string | null;
  task_date: string;
  start_time: string | null;
  end_time: string | null;
  priority: "low" | "medium" | "high" | "urgent";
  category: string | null;
}

export interface TaskResponse {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  task_date: string;
  start_time: string | null;
  end_time: string | null;
  priority: string;
  category: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface BulkTaskResponse {
  message: string;
  total_created: number;
  tasks: TaskResponse[];
}

const getAccessToken = async () => {
  const token = await SecureStore.getItemAsync("access_token");

  if (!token) {
    throw new Error("Your session has expired. Please log in again.");
  }

  return token;
};

const parseResponse = async (response: Response) => {
  const text = await response.text();

  let result: any = {};

  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    let message = `Server error: ${response.status}`;

    if (typeof result.detail === "string") {
      message = result.detail;
    } else if (Array.isArray(result.detail)) {
      message = result.detail
        .map((item: any) => {
          const location = Array.isArray(item.loc)
            ? item.loc.join(" → ")
            : "Field";

          return `${location}: ${item.msg}`;
        })
        .join("\n");
    }

    throw new Error(message);
  }

  return result;
};

export const createTask = async (
  taskData: CreateTaskPayload
): Promise<TaskResponse> => {
  const accessToken = await getAccessToken();

  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(taskData),
  });

  return parseResponse(response);
};

export const createMultipleTasks = async (
  tasks: CreateTaskPayload[]
): Promise<BulkTaskResponse> => {
  const accessToken = await getAccessToken();

  const response = await fetch(`${API_BASE_URL}/tasks/bulk`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ tasks }),
  });

  return parseResponse(response);
};
