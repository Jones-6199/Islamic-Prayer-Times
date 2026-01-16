import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Prayer from "./Prayer";
import { Box } from "@mui/material";
import Fajr from "../../public/images/fajr.png";
import Duhr from "../../public/images/duhr.png";
import Asr from "../../public/images/asr.png";
import Maghrib from "../../public/images/maghrib.png";
import Ishaa from "../../public/images/isha.png";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import "moment/dist/locale/ar-dz";
moment.locale("ar");

export default function MainContent() {
  const [remainingTime, setRemainingTime] = useState();
  const [nextPrayerIndex, setNextPrayerIndex] = useState(2);

  const prayersArr = [
    { key: "Fajr", displayName: "الفجر" },
    { key: "Dhuhr", displayName: "الظهر" },
    { key: "Asr", displayName: "العصر" },
    { key: "Maghrib", displayName: "المغرب" },
    { key: "Isha", displayName: "العشاء" },
  ];

  const [today, setToday] = useState("");

  const [timings, setTimes] = useState({
    Fajr: "04:28",
    Dhuhr: "11:58",
    Asr: "15:18",
    Maghrib: "18:03",
    Isha: "19:33",
  });

  const [selectCity, setSelectCity] = useState({
    displayName: "Makkah al Mukarramah",
    apiName: "Makkah al Mukarramah",
  });

  useEffect(() => {
    const getTimings = async () => {
      const res = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?country=SA&city=${selectCity.apiName}`
      );
      setTimes(res.data.data.timings);
    };
    getTimings();
  }, [selectCity]);

  const setUpCountDownTimer = () => {
    const momentNow = moment();

    let prayerIndex = 0;
    if (momentNow.isBefore(moment(timings.Fajr, "HH:mm"))) prayerIndex = 0;
    else if (momentNow.isBefore(moment(timings.Dhuhr, "HH:mm")))
      prayerIndex = 1;
    else if (momentNow.isBefore(moment(timings.Asr, "HH:mm"))) prayerIndex = 2;
    else if (momentNow.isBefore(moment(timings.Maghrib, "HH:mm")))
      prayerIndex = 3;
    else if (momentNow.isBefore(moment(timings.Isha, "HH:mm"))) prayerIndex = 4;
    else prayerIndex = 0;

    setNextPrayerIndex(prayerIndex);

    let nextPrayerMoment = moment(
      timings[prayersArr[prayerIndex].key],
      "HH:mm"
    );

    // If next prayer is Fajr and already passed today, add 1 day
    if (prayerIndex === 0 && momentNow.isAfter(nextPrayerMoment)) {
      nextPrayerMoment.add(1, "day");
    }

    const diff = nextPrayerMoment.diff(momentNow);
    const duration = moment.duration(diff);

    const formatted = `${duration
      .hours()
      .toString()
      .padStart(2, "0")}:${duration
      .minutes()
      .toString()
      .padStart(2, "0")}:${duration.seconds().toString().padStart(2, "0")}`;

    setRemainingTime(formatted);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setUpCountDownTimer();
    }, 1000);

    const t = moment();
    setToday(t.format("MMM Do YYYY | H:mm"));

    return () => clearInterval(interval);
  }, [timings]);

  const [city, setCity] = useState("");

  const handleCityChange = (e) => {
    const cityObject = AvCities.find((item) => item.apiName === e.target.value);
    setSelectCity(cityObject);
    setCity(e.target.value);
  };

  const AvCities = [
    { displayName: "Makkah al Mukarramah", apiName: "Makkah al Mukarramah" },
    { displayName: "Riyadh", apiName: "Al Riyadh" },
    { displayName: "Madinah al munawwarah", apiName: "Madinah al munawwarah" },
  ];

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={6}>
          <div>
            <h2> {today} </h2>
            <h1> {selectCity.displayName} </h1>
          </div>
        </Grid>

        <Grid size={6}>
          <div>
            <h2> متبقي حتى صلاة {prayersArr[nextPrayerIndex].displayName} </h2>
            <h1> {remainingTime} </h1>
          </div>
        </Grid>
      </Grid>

      <Divider sx={{ borderColor: "white", opacity: "0.1" }} />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-around"
        spacing={2}
        sx={{ marginTop: "50px" }}>
        <Prayer
          img={Fajr}
          prayerName={"Fajr (صلاة الفجر)"}
          prayerTime={timings.Fajr}
        />
        <Box />
        <Prayer
          img={Duhr}
          prayerName={"Duhr (صلاة الظهر)"}
          prayerTime={timings.Dhuhr}
        />
        <Prayer
          img={Asr}
          prayerName={"Asr (صلاة العصر)"}
          prayerTime={timings.Asr}
        />
        <Prayer
          img={Maghrib}
          prayerName={"Maghrib (صلاة المغرب)"}
          prayerTime={timings.Maghrib}
        />
        <Prayer
          img={Ishaa}
          prayerName={"Ishaa (صلاة العشاء)"}
          prayerTime={timings.Isha}
        />
      </Stack>

      <Stack direction={"row"} justifyContent={"center"} marginTop={"50px"}>
        <FormControl
          fullWidth
          sx={{ marginTop: "20px", width: "20%" }}
          size="small">
          <InputLabel id="city-select-label" sx={{ color: "white" }}>
            المدينة (City)
          </InputLabel>
          <Select
            labelId="city-select-label"
            id="city-select"
            value={city}
            label="المدينة (City)"
            onChange={handleCityChange}
            sx={{
              color: "white",
              ".MuiOutlinedInput-notchedOutline": { borderColor: "white" },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "white",
              },
              ".MuiSvgIcon-root ": { fill: "white !important" },
            }}>
            {AvCities.map((c) => {
              return (
                <MenuItem key={c.apiName} value={c.apiName}>
                  {c.displayName}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      </Stack>
    </>
  );
}
