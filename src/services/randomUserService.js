export const getRandomUser = async () => {
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (data.results && data.results.length > 0) {
            return data.results[0];
        }
        throw new Error("No user data found");
    } catch (error) {
        console.error("Fetch random user error:", error);
        throw error;
    }
};
