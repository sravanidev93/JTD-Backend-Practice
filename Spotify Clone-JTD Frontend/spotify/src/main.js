import "./index.css";
import "./style.css";

import { fetchRequest,getPlaylists } from "../api";
import { END_POINTS } from "./common";



const PLAYLIST_IDS = [
    { id: "37i9dQZF1DX7vl8XKmpwdM" },
    { id: "37i9dQZF1DWXtlo6ENS92N" },
    { id: "37i9dQZF1DX5cZuAHLNjGz" },
    { id: "37i9dQZF1DWXkMnNwaapIj" },
    { id: "37i9dQZF1DXaDDXaHNhJDD" }
];


const fetchAllPlaylists = async () => {
    try {
        const PLAYLISTS = await Promise.all(
            PLAYLIST_IDS.map(({ id }) => getPlaylists(id))
        );

        console.log("Fetched Playlists:", PLAYLISTS);
        return PLAYLISTS;
    } catch (error) {
        console.error("Error fetching playlists:", error.message);
    }
};





const getUserProfile = () => fetchRequest(END_POINTS.USER_PROFILE);

function showUserProfile(userProfile) {
    const { display_name } = userProfile;
    const userProfileButton = document.getElementById("user-profile-button");
    userProfileButton.textContent = display_name.at(0);

}



document.addEventListener("DOMContentLoaded", async () => {
    const userProfile = await getUserProfile();
    showUserProfile(userProfile);

    const playlists=await fetchAllPlaylists();
    //console.log(playlists)
    
   




})