import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store/store"; // Ensure this import is correct and RootState properly reflects your state structure
import { fetchHabits, Habit } from "../store/habit-slice";
import { LinearProgress, Paper, Typography } from "@mui/material";

const HabitStats = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { habits, isLoading, error } = useSelector(
    (state: RootState) => state.habits
  );

  const getCompletedToday = () => {
    const today = new Date().toISOString().split("T")[0];
    return habits.filter((habit) => habit.completedDates.includes(today))
      .length;
  };

  const getStreak = (habit: Habit) => {
    let streak = 0;
    const currentDate = new Date();
    while (true) {
      const dateSting = currentDate.toISOString().split("T")[0];
      if (habit.completedDates.includes(dateSting)) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1); // Move back one day
      } else {
        break;
      }
    }
    return streak;
  };

  const getlongestStreak = () => {
    return Math.max(...habits.map(getStreak));
  };

  useEffect(() => {
    dispatch(fetchHabits());
  }, [dispatch]); // Added dispatch to dependencies array to silence warnings and ensure correctness

  if (isLoading) {
    return <LinearProgress />;
  }
  if (error) {
    return <Typography color="error"> {error}</Typography>;
  }

  return (
    <Paper elevation={2} sx={{ p: 2, mt: 4 }}>
      <Typography variant="h6" gutterBottom>
        Habit Statistics
      </Typography>{" "}
      <Typography variant="body1">Total Habits:{habits.length}</Typography>{" "}
      <Typography variant="body1">
        Completed Today: {getCompletedToday()}
      </Typography>{" "}
      <Typography variant="body1">
        Total Habits: {getlongestStreak()}
      </Typography>
    </Paper>
  );
};

export default HabitStats;
