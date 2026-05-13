require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./User.model');
const Skill = require('./Skill.model');
const BusinessIdea = require('./BusinessIdea.model');
const Roadmap = require('./Roadmap.model');
const Resource = require('./Resource.model');
const Mentor = require('./Mentor.model');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected for seeding...');
  } catch (err) {
    console.error('❌ DB Error:', err.message);
    process.exit(1);
  }
};

const seedData = async () => {
  await connectDB();

  // Clear existing data
  await User.deleteMany();
  await Skill.deleteMany();
  await BusinessIdea.deleteMany();
  await Roadmap.deleteMany();
  await Resource.deleteMany();
  await Mentor.deleteMany();
  console.log('🗑️  Cleared existing data');

  // ── SKILLS ──────────────────────────────────────────────
  const skills = await Skill.insertMany([
    { name: 'Tailoring',          category: 'fashion',     tags: ['sewing', 'clothes', 'stitching'] },
    { name: 'Food Preparation',   category: 'food',        tags: ['cooking', 'baking', 'catering'] },
    { name: 'Digital Marketing',  category: 'digital',     tags: ['social media', 'SEO', 'ads'] },
    { name: 'Mobile Repair',      category: 'repair',      tags: ['electronics', 'smartphone', 'hardware'] },
    { name: 'Handicrafts',        category: 'handcraft',   tags: ['art', 'craft', 'handmade'] },
    { name: 'Tutoring',           category: 'education',   tags: ['teaching', 'coaching', 'academic'] },
    { name: 'Graphic Design',     category: 'digital',     tags: ['design', 'photoshop', 'logo'] },
    { name: 'Organic Farming',    category: 'agriculture', tags: ['farming', 'organic', 'vegetables'] },
    { name: 'Beauty & Makeup',    category: 'fashion',     tags: ['makeup', 'beauty', 'salon'] },
    { name: 'Web Development',    category: 'digital',     tags: ['coding', 'website', 'HTML', 'CSS'] },
  ]);
  console.log('✅ Skills seeded');

  // ── ADMIN USER ───────────────────────────────────────────
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@entreskill.com',
    password: adminPassword,
    role: 'admin',
    isVerified: true,
  });
  console.log('✅ Admin user seeded');
  console.log('   Email:    admin@entreskill.com');
  console.log('   Password: admin123');

  // ── SAMPLE USER ──────────────────────────────────────────
  const userPassword = await bcrypt.hash('user123', 10);
  const sampleUser = await User.create({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: userPassword,
    role: 'user',
    skills: [skills[0]._id, skills[1]._id],
    interests: ['food', 'fashion', 'handcraft'],
    bio: 'Aspiring entrepreneur from Pune',
    location: 'Pune, Maharashtra',
    isVerified: true,
  });
  console.log('✅ Sample user seeded');
  console.log('   Email:    priya@example.com');
  console.log('   Password: user123');

  // ── MENTOR USER ──────────────────────────────────────────
  const mentorPassword = await bcrypt.hash('mentor123', 10);
  const mentorUser = await User.create({
    name: 'Rahul Verma',
    email: 'rahul@example.com',
    password: mentorPassword,
    role: 'mentor',
    bio: 'Business coach with 10 years experience helping micro-entrepreneurs',
    location: 'Mumbai, Maharashtra',
    isVerified: true,
  });

  const mentor = await Mentor.create({
    user: mentorUser._id,
    expertise: ['Food Business', 'Digital Marketing', 'Business Planning'],
    experience: 10,
    bio: 'Helped 200+ entrepreneurs launch their micro-businesses successfully',
    availability: 'Weekends 10AM - 5PM',
    sessionRate: 500,
    isVerified: true,
    rating: 4.8,
    totalSessions: 245,
  });
  console.log('✅ Mentor seeded');
  console.log('   Email:    rahul@example.com');
  console.log('   Password: mentor123');

  // ── BUSINESS IDEAS ───────────────────────────────────────
  const ideas = await BusinessIdea.insertMany([
    {
      title: 'Home Tiffin Service',
      description: 'Start a home-based tiffin service delivering fresh homemade meals to office workers and students in your area.',
      category: 'food',
      requiredSkills: [skills[1]._id],
      estimatedCost: { min: 5000, max: 15000, currency: 'INR' },
      difficulty: 'beginner',
      timeToStart: '2-4 weeks',
      potentialIncome: '₹15,000 - ₹40,000/month',
      tags: ['food', 'cooking', 'home-based', 'tiffin'],
      isApproved: true,
      createdBy: admin._id,
    },
    {
      title: 'Boutique Tailoring Shop',
      description: 'Launch a tailoring business specializing in custom clothing, alterations and designer blouses from home or a small shop.',
      category: 'fashion',
      requiredSkills: [skills[0]._id],
      estimatedCost: { min: 10000, max: 30000, currency: 'INR' },
      difficulty: 'beginner',
      timeToStart: '1-2 months',
      potentialIncome: '₹20,000 - ₹60,000/month',
      tags: ['tailoring', 'fashion', 'clothing', 'stitching'],
      isApproved: true,
      createdBy: admin._id,
    },
    {
      title: 'Handmade Craft Store',
      description: 'Sell handmade crafts, jewelry and art online via Instagram, WhatsApp and local exhibitions.',
      category: 'handcraft',
      requiredSkills: [skills[4]._id],
      estimatedCost: { min: 2000, max: 10000, currency: 'INR' },
      difficulty: 'beginner',
      timeToStart: '1-2 weeks',
      potentialIncome: '₹8,000 - ₹25,000/month',
      tags: ['handmade', 'craft', 'art', 'online'],
      isApproved: true,
      createdBy: admin._id,
    },
    {
      title: 'Freelance Digital Marketing',
      description: 'Offer social media management, SEO and paid ads services to local small businesses.',
      category: 'digital',
      requiredSkills: [skills[2]._id],
      estimatedCost: { min: 0, max: 5000, currency: 'INR' },
      difficulty: 'intermediate',
      timeToStart: '1-2 weeks',
      potentialIncome: '₹25,000 - ₹80,000/month',
      tags: ['digital', 'freelance', 'social media', 'marketing'],
      isApproved: true,
      createdBy: admin._id,
    },
    {
      title: 'Mobile Phone Repair Shop',
      description: 'Open a mobile repair shop offering screen replacement, battery change and software fixes.',
      category: 'repair',
      requiredSkills: [skills[3]._id],
      estimatedCost: { min: 20000, max: 50000, currency: 'INR' },
      difficulty: 'intermediate',
      timeToStart: '1-3 months',
      potentialIncome: '₹20,000 - ₹50,000/month',
      tags: ['repair', 'mobile', 'electronics', 'shop'],
      isApproved: true,
      createdBy: admin._id,
    },
  ]);
  console.log('✅ Business ideas seeded');

  // ── RESOURCES ────────────────────────────────────────────
  await Resource.insertMany([
    {
      title: 'How to Start a Tiffin Service',
      type: 'video',
      url: 'https://www.youtube.com/watch?v=example1',
      description: 'Complete guide to launching a profitable tiffin service from home',
      skillCategory: 'food',
      uploadedBy: admin._id,
      isApproved: true,
    },
    {
      title: 'FSSAI Registration Guide for Food Business',
      type: 'article',
      url: 'https://example.com/fssai-guide',
      description: 'Step by step guide to get FSSAI license for your food business',
      skillCategory: 'food',
      uploadedBy: admin._id,
      isApproved: true,
    },
    {
      title: 'GST Registration Checklist for Small Business',
      type: 'checklist',
      url: 'https://example.com/gst-checklist',
      description: 'Everything you need to register for GST as a micro entrepreneur',
      skillCategory: 'other',
      uploadedBy: admin._id,
      isApproved: true,
    },
  ]);
  console.log('✅ Resources seeded');

  // ── ROADMAP ──────────────────────────────────────────────
  await Roadmap.insertMany([
    {
      businessIdea: ideas[0]._id,
      title: 'Home Tiffin Service — Complete Roadmap',
      description: 'A step by step guide to launch your tiffin service in 4 weeks',
      totalDuration: '4-6 weeks',
      isApproved: true,
      createdBy: admin._id,
      steps: [
        {
          stepNumber: 1,
          title: 'Validate your idea',
          description: 'Talk to 10 potential customers in your area. Ask if they would pay for homemade tiffin. Take pre-orders to confirm demand.',
          category: 'validation',
          estimatedDays: 5,
          checklist: [
            { item: 'Talk to 10 potential customers' },
            { item: 'Identify target area and customers' },
            { item: 'Decide on menu and pricing' },
            { item: 'Take at least 3 pre-orders' },
          ],
        },
        {
          stepNumber: 2,
          title: 'Get FSSAI registration',
          description: 'Apply for basic FSSAI food license online. Required for any food business in India. Takes 7-10 days.',
          category: 'legal',
          estimatedDays: 10,
          checklist: [
            { item: 'Apply on fssai.gov.in' },
            { item: 'Submit ID proof and address proof' },
            { item: 'Pay registration fee ₹100' },
            { item: 'Receive FSSAI certificate' },
          ],
        },
        {
          stepNumber: 3,
          title: 'Set up your kitchen',
          description: 'Buy essential equipment: containers, tiffin boxes, bags. Estimate cost ₹5,000 - ₹10,000.',
          category: 'operations',
          estimatedDays: 7,
          checklist: [
            { item: 'Buy tiffin containers (50 units)' },
            { item: 'Buy delivery bags' },
            { item: 'Set up kitchen workspace' },
            { item: 'Plan weekly menu' },
          ],
        },
        {
          stepNumber: 4,
          title: 'Market your business',
          description: 'Create WhatsApp groups, post on local Facebook groups, put up flyers near offices and colleges.',
          category: 'marketing',
          estimatedDays: 7,
          checklist: [
            { item: 'Create WhatsApp Business account' },
            { item: 'Post in local Facebook/Instagram groups' },
            { item: 'Print and distribute 100 flyers' },
            { item: 'Ask first customers for referrals' },
          ],
        },
        {
          stepNumber: 5,
          title: 'Launch and collect feedback',
          description: 'Start delivering to your first 10 customers. Collect feedback, improve recipes and expand.',
          category: 'operations',
          estimatedDays: 14,
          checklist: [
            { item: 'Deliver to first 10 customers' },
            { item: 'Collect WhatsApp feedback' },
            { item: 'Adjust menu based on feedback' },
            { item: 'Scale to 25+ customers' },
          ],
        },
      ],
    },
    {
      businessIdea: ideas[1]._id,
      title: 'Boutique Tailoring Shop — Complete Roadmap',
      description: 'Launch your tailoring business in 6 weeks with this step by step plan',
      totalDuration: '6-8 weeks',
      isApproved: true,
      createdBy: admin._id,
      steps: [
        {
          stepNumber: 1,
          title: 'Assess your skills and niche',
          description: 'Decide your specialization — blouses, alterations, kids wear or designer outfits. Practice 10 sample pieces.',
          category: 'validation',
          estimatedDays: 7,
          checklist: [
            { item: 'Decide your tailoring niche' },
            { item: 'Prepare 5-10 sample pieces' },
            { item: 'Research local competition and pricing' },
            { item: 'Take feedback from friends and family' },
          ],
        },
        {
          stepNumber: 2,
          title: 'Set up your workspace',
          description: 'Buy or service your sewing machine. Set up a clean workspace at home or rent a small shop.',
          category: 'operations',
          estimatedDays: 10,
          checklist: [
            { item: 'Service or buy sewing machine' },
            { item: 'Buy basic tools — scissors, thread, needles' },
            { item: 'Set up workspace with good lighting' },
            { item: 'Stock fabric samples' },
          ],
        },
        {
          stepNumber: 3,
          title: 'Register your business',
          description: 'Register as a sole proprietor. Open a separate bank account for your business.',
          category: 'legal',
          estimatedDays: 7,
          checklist: [
            { item: 'Register as sole proprietor' },
            { item: 'Open business bank account' },
            { item: 'Apply for Udyam (MSME) registration' },
            { item: 'Get visiting cards printed' },
          ],
        },
        {
          stepNumber: 4,
          title: 'Build your portfolio',
          description: 'Click good photos of your work. Create an Instagram page to showcase your designs.',
          category: 'marketing',
          estimatedDays: 7,
          checklist: [
            { item: 'Photograph 10 best pieces' },
            { item: 'Create Instagram business account' },
            { item: 'Post consistently 3x per week' },
            { item: 'Join local WhatsApp groups' },
          ],
        },
      ],
    },
  ]);
  console.log('✅ Roadmaps seeded');

  console.log('\n🎉 Database seeded successfully!');
  console.log('─────────────────────────────────');
  console.log('Test accounts:');
  console.log('👑 Admin   → admin@entreskill.com  / admin123');
  console.log('👤 User    → priya@example.com     / user123');
  console.log('👨‍🏫 Mentor  → rahul@example.com    / mentor123');
  console.log('─────────────────────────────────');

  process.exit(0);
};

seedData();