import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import { LayersOutlined, Search, StarOutline } from "@mui/icons-material";
import Markers from "@/map/Markers";
import { Fab } from "@mui/material";
import Helm from "@/util/Helm";
import { useEffect } from "react";

export default () => {
    const navigate = useNavigate();
    const { city } = useParams();
    const { pathname, state } = useLocation();

    const isBrowsing = !pathname.split("/")[2] && state !== "menu";

    useEffect(() => {
        if (!isBrowsing) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;

            const target = e.target as HTMLElement | null;
            if (target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "")) return;

            switch (e.key.toLowerCase()) {
                case "c":
                    e.preventDefault();
                    navigate("/cities", { state: { focusSearch: true } });
                    break;
                case "f":
                    e.preventDefault();
                    navigate(`/${city}/search`);
                    break;
            }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isBrowsing, city]);

    return (
        <>
            <Helm variable="city" />

            <Fab
                color="primary"
                sx={{ position: "absolute", right: 16, top: 16 }}
                size="small"
                onClick={() => navigate(`/${city}/search`)}
            >
                <Search />
            </Fab>

            <Fab
                color="primary"
                sx={{ position: "absolute", right: 16, top: 16 * 7 }}
                size="small"
                onClick={() => navigate(`/${city}/favoriteStops`)}
            >
                <StarOutline />
            </Fab>

            <Fab
                sx={{ position: "absolute", right: 16, top: 16 * 10 }}
                color="primary"
                size="small"
                onClick={() => navigate(`/${city}/layers`)}
            >
                <LayersOutlined />
            </Fab>

            <Markers city={city!} />

            <Outlet />
        </>
    );
};
