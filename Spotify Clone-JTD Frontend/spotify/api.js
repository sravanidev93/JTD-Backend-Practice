import { ACCESS_TOKEN, BASE_API, END_POINTS, EXPIRES_IN, logout, TOKEN_TYPE } from "./src/common";



const getAccessToken = () => {
    const accessToken = localStorage.getItem("ACCESS_TOKEN");
    const expiry = parseInt(localStorage.getItem("EXPIRES_IN"), 10);
    const tokenType = localStorage.getItem("TOKEN_TYPE");

    console.log('Access Token:', accessToken, 'Expiry:', expiry, "token type: ",tokenType, 'Current Time:', Date.now());
    if (Date.now() < expiry) {
        return { accessToken, tokenType };
    } else {
        logout();
        console.error("Token expired");
    }
};



export const fetchRequest = async (endPoint, method = "GET") => {
    try {
        const { accessToken, tokenType } = getAccessToken();
        if (!accessToken || !tokenType) {
            throw new Error("No access token or token type found");
        }
        const url = `${BASE_API}/${endPoint}`;
        console.log('Fetching URL:', url);

        const response = await fetch(url, {
            headers: {
                Authorization: `${tokenType} ${accessToken}`,
            },
            method,
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error in fetchRequest:', error.message);
        throw error;
    }
};


// https://api.spotify.com/v1/playlists/3cEYpjA9oz9GiPac4AsH4n 
//https://api.spotify.com/v1/playlists/{playlist_id}




    
    

  export  const getPlaylists = async (playlist_id, method = "GET") => {
        try {
            const { accessToken, tokenType } = getAccessToken(); // Assuming you have this function
            if (!accessToken || !tokenType) {
                throw new Error("No access token or token type found");
            }
            const url = `${BASE_API}/${END_POINTS.PLAYLIST}/${playlist_id}`;
            console.log("Fetching URL:", url);
    
            const response = await fetch(url, {
                headers: {
                    Authorization: `${tokenType} ${accessToken}`,
                },
                method,
            });
    
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }
    
            return await response.json();
        } catch (error) {
            console.error("Error in fetchRequest:", error.message);
            throw error;
        }
    };
    
   
    
    
