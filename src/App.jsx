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
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>API Validation Tester</h1>
                <p style={styles.subtitle}>
                    Enter your email and API endpoint to test your deployment.
                </p>

                <form onSubmit={handleTest} style={styles.form}>
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={styles.input}
                    />

                    <input
                        type="text"
                        placeholder="API Endpoint URL"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                        style={styles.input}
                    />

                    <button type="submit" disabled={loading} style={styles.button}>
                        {loading ? "Testing..." : "Test Endpoint"}
                    </button>
                </form>

                {response && (
                    <div style={styles.responseBox}>
                        <h3>Response</h3>
                        <pre style={styles.pre}>{response}</pre>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        fontFamily: "Arial, sans-serif",
        padding: 20,
    },
    card: {
        background: "white",
        padding: 40,
        borderRadius: 12,
        width: "100%",
        maxWidth: 500,
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    },
    title: {
        marginBottom: 10,
        textAlign: "center",
    },
    subtitle: {
        textAlign: "center",
        fontSize: 14,
        color: "#666",
        marginBottom: 30,
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: 15,
    },
    input: {
        padding: 12,
        borderRadius: 6,
        border: "1px solid #ccc",
        fontSize: 14,
    },
    button: {
        padding: 12,
        borderRadius: 6,
        border: "none",
        backgroundColor: "#667eea",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
    },
    responseBox: {
        marginTop: 25,
        background: "#f4f4f4",
        padding: 15,
        borderRadius: 8,
        maxHeight: 200,
        overflowY: "auto",
    },
    pre: {
        margin: 0,
        fontSize: 12,
    },
};

export default App;