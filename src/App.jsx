import { useState } from "react";

function App() {
    const [email, setEmail] = useState("");
    const [url, setUrl] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTest = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResponse("");

        try {
            const testUrl = `https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task?url=${encodeURIComponent(
                url
            )}&email=${encodeURIComponent(email)}`;

            const res = await fetch(testUrl);
            const data = await res.json();

            setResponse(JSON.stringify(data, null, 2));
        } catch (error) {
            setResponse("Error testing endpoint.");
        }

        setLoading(false);
    };

    return (
        <div style={{ padding: 30, fontFamily: "Arial" }}>
            <h2>API Validation Tester</h2>

            <form onSubmit={handleTest}>
                <div>
                    <label>Email:</label>
                    <br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: 300 }}
                    />
                </div>

                <br />

                <div>
                    <label>API Endpoint URL:</label>
                    <br />
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                        style={{ width: 300 }}
                    />
                </div>

                <br />

                <button type="submit" disabled={loading}>
                    {loading ? "Testing..." : "Test Endpoint"}
                </button>
            </form>

            <br />

            {response && (
                <div>
                    <h3>Response:</h3>
                    <pre>{response}</pre>
                </div>
            )}
        </div>
    );
}

export default App;