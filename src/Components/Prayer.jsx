import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";

export default function Prayer({ img, prayerTime, prayerName }) {
  return (
    <div>
      <Card sx={{ maxWidth: 345, borderRadius: 3, boxShadow: 3 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="180"
            image={img} 
            alt="Fajr Prayer"
          />
          <CardContent>
            <h2 gutterBottom variant="h2" component="div" fontWeight="bold">
              {prayerName}
            </h2>

            {/* http://api.aladhan.com/v1/timingsByCity?country=SA&city=Makkah al Mukarramah  */}

            <h1
              style={{ color: "green" }}
              variant="h6"
              sx={{ mt: 1, color: "primary.main" }}>
              {prayerTime}
            </h1>
          </CardContent>
        </CardActionArea>
      </Card>
    </div>
  );
}
