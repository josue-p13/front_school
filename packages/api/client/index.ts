const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class ApiClient {
    private baseURL: string
    private token: string | null = null // esto significa que si no hay token, se inicialice como null

    constructor(baseURL: string) {
        this.baseURL = baseURL
    }

    setToken(token: string) {
        this.token = token
    }

    async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> { // RequestInit es el cuerpo de la petición como en fetch
        const url = `${this.baseURL}${endpoint}`
        
        const config: RequestInit = {
            headers: {
                'Content-Type': 'application/json',
                ...(this.token && { Authorization: `Bearer ${this.token}` }),
                ...options.headers,
            },
            ...options,
        };

        const response = await fetch(url, config)
        
        if (!response.ok) {
            throw new Error(`Error en el HTTP: ${response.status}`)
        }
        
        return response.json()
    }
}

export const apiClient = new ApiClient(API_BASE_URL)