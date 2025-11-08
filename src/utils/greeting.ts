export const getTimeBasedGreeting = (userName: string, timeZone: string = 'America/New_York'): string => {
  const now = new Date();
  const hour = now.toLocaleString('en-US', { hour: 'numeric', hour12: false, timeZone });

  let timeOfDay: string;
  if (hour >= 5 && hour < 12) {
    timeOfDay = 'morning';
  } else if (hour >= 12 && hour < 17) {
    timeOfDay = 'afternoon';
  } else {
    timeOfDay = 'evening';
  }

  return `Good ${timeOfDay}, ${userName}!`;
};
