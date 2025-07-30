// utils/scoreCalculators.js

function calculatePunctuality(leaves) {
  if (leaves >  9) return 1;
  if (leaves <= 5) return 2;
  if (leaves <= 7) return 3;
  if (leaves <= 9) return 4;
  return 5;
}

function calculateRating(...scores) {
  let count=0;
  let sum =0;
  scores.forEach(score => {
    sum+=score;
    count++;
  });
  let avg=sum/count;
  if (avg < 10) return 1;
  if (avg <= 19) return 2;
  if (avg <= 29) return 3;
  if (avg <= 39) return 4;
  return 5;

}

function calculateTechSkills1(...scores) {
  let sum =0;
  scores.forEach(score => {
    sum+=score;
  });
  let overallscore=sum/2; // change the 2 t9 variable
  if (overallscore < 40) return 1;
  if (overallscore <= 60) return 2;
  if (overallscore <= 70) return 3;
  if (overallscore < 80) return 4;
  if (overallscore >= 80) return 5;

}

function calculateTechSkills2(Excel_Coding, Python_Coding) {
  const overallScore = (Excel_Coding + Python_Coding) / 2;

  if (overallScore < 20) return 1;
  if (overallScore <= 40) return 2;
  if (overallScore <= 50) return 3;
  if (overallScore < 60) return 4;
  return 5;
}



module.exports = {
  calculatePunctuality,
  calculateRating,
  calculateTechSkills1,
  calculateTechSkills2
};
