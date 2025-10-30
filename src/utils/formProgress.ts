export const calculateFormProgress = (
  formValues: Record<string, any>,
  requiredFields: string[],
): number => {
  if (!requiredFields.length) return 0;

  let filledCount = 0;

  for (const field of requiredFields) {
    const value = formValues[field];
    if (
      value !== undefined &&
      value !== null &&
      value !== '' &&
      !(typeof value === 'string' && value.trim() === '')
    ) {
      filledCount++;
    }
  }

  const percentage = Math.round((filledCount / requiredFields.length) * 100);
  return percentage;
};
