
export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export interface RequestOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
}

export interface HttpError {
  status: number;
  message: string;
}

type HttpClientConfig = {
  baseURL: string;
  getToken: () => string | null;
  onUnauthorized?: () => void;
};

export const createHttpClient = ({
  baseURL,
  getToken,
  onUnauthorized,
}: HttpClientConfig) => {
  const request = async <TResponse, TBody = unknown>(
    endpoint: string,
    options: RequestOptions<TBody> = {}
  ): Promise<TResponse> => {
    const token = getToken();

    const config: RequestInit = {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers ?? {}),
      },
      ...(options.body ? { body: JSON.stringify(options.body) } : {}),
    };

    const response = await fetch(`${baseURL}${endpoint}`, config);

    if (response.status === 401) {
      onUnauthorized?.();
      throw new Error("No autorizado");
    }

    let data: unknown = null;

    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      const error: HttpError = {
        status: response.status,
        message:
          (data as any)?.message ?? "Error en la petición",
      };
      throw error;
    }

    return data as TResponse;
  };

  return {
    get: <T>(url: string, options?: RequestOptions) =>
      request<T>(url, { ...options, method: "GET" }),

    post: <T, B = unknown>(url: string, body?: B, options?: RequestOptions<B>) =>
      request<T, B>(url, { ...options, method: "POST", body }),

    put: <T, B = unknown>(url: string, body?: B, options?: RequestOptions<B>) =>
      request<T, B>(url, { ...options, method: "PUT", body }),

    delete: <T>(url: string, options?: RequestOptions) =>
      request<T>(url, { ...options, method: "DELETE" }),
  };
};