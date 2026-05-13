const recommend = (user, allIdeas) => {
  const userSkillIds = (user.skills || []).map(s => s._id.toString());
  const userInterests = (user.interests || []).map(i => i.toLowerCase());

  const scored = allIdeas.map(idea => {
    let score = 0;

    const ideaSkillIds = (idea.requiredSkills || []).map(s => s._id.toString());
    const matchedSkills = ideaSkillIds.filter(id => userSkillIds.includes(id));
    score += matchedSkills.length * 10;

    if (userInterests.includes((idea.category || '').toLowerCase())) score += 5;

    const ideaTags = (idea.tags || []).map(t => t.toLowerCase());
    ideaTags.forEach(tag => {
      if (userInterests.includes(tag)) score += 2;
    });

    if (idea.difficulty === 'beginner' && userSkillIds.length <= 2) score += 3;

    return {
      ...idea.toObject(),
      matchScore: score,
      matchedSkills: matchedSkills.length,
    };
  });

  return scored
    .filter(idea => idea.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 10);
};

module.exports = { recommend };