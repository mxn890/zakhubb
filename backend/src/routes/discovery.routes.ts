import { Router, Response } from 'express';
import { body } from 'express-validator';
import { query } from '../config/database.js';
import { authenticate, AuthRequest } from '../middleware/auth.middleware.js';
import { requireCredits } from '../middleware/credits.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { asyncHandler } from '../middleware/error.middleware.js';
import { deductCredits } from '../utils/credits.js';

const router = Router();
router.use(authenticate);

const SEARCH_COST = 5; // Credits per search

// YouTube Channel Discovery
router.post(
  '/youtube/channels',
  requireCredits({ youtube: SEARCH_COST }),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const filters = req.body;

    // Deduct credits
    await deductCredits(
      req.userId!,
      { youtube: SEARCH_COST },
      undefined,
      'YouTube channel search'
    );

    // TODO: Call actual YouTube API here
    // For now, return mock data
    const mockChannels = [
      {
        id: `yt-${Date.now()}-1`,
        name: 'Tech Channel',
        category: 'Technology',
        subscribers: '1.2M',
        subscribersRaw: 1200000,
        avgViews: '500K',
        avgViewsRaw: 500000,
        engagementRate: '4.5%',
        uploadsPerWeek: 3,
        topics: ['Tech', 'AI', 'Programming'],
        opportunityScore: 85,
        riskScore: 15
      }
    ];

    // Log activity
    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'system')`,
      [req.userId, `Searched YouTube channels (${mockChannels.length} results)`]
    );

    res.json(mockChannels);
  })
);

// Google Company Discovery
router.post(
  '/google/companies',
  requireCredits({ google: SEARCH_COST }),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const filters = req.body;

    // Deduct credits
    await deductCredits(
      req.userId!,
      { google: SEARCH_COST },
      undefined,
      'Google company search'
    );

    // TODO: Call actual Google API/ScrapingDog here
    const mockCompanies = [
      {
        id: `comp-${Date.now()}-1`,
        name: 'Example Company',
        industry: 'Technology',
        location: 'San Francisco, CA',
        employees: '50-100',
        revenue: '$10M-$50M',
        website: 'https://example.com',
        domain: 'example.com',
        email: 'contact@example.com',
        opportunityScore: 75,
        riskScore: 25
      }
    ];

    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'system')`,
      [req.userId, `Searched Google companies (${mockCompanies.length} results)`]
    );

    res.json(mockCompanies);
  })
);

// LinkedIn Profile Discovery
router.post(
  '/linkedin/profiles',
  requireCredits({ linkedin: SEARCH_COST }),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const filters = req.body;

    // Deduct credits
    await deductCredits(
      req.userId!,
      { linkedin: SEARCH_COST },
      undefined,
      'LinkedIn profile search'
    );

    // TODO: Call actual LinkedIn API here
    const mockProfiles = [
      {
        id: `li-${Date.now()}-1`,
        name: 'John Doe',
        title: 'Senior Software Engineer',
        company: 'Tech Corp',
        location: 'New York, NY',
        emailStatus: 'verified',
        linkedinUrl: 'https://linkedin.com/in/johndoe',
        score: 80,
        risk: 'low'
      }
    ];

    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'system')`,
      [req.userId, `Searched LinkedIn profiles (${mockProfiles.length} results)`]
    );

    res.json(mockProfiles);
  })
);

// UK Company Search
router.post(
  '/companies/uk',
  requireCredits({ google: SEARCH_COST }),
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const filters = req.body;

    // Deduct credits
    await deductCredits(
      req.userId!,
      { google: SEARCH_COST },
      undefined,
      'UK company search'
    );

    // TODO: Call UK Companies House API here
    const mockUKCompanies = [
      {
        id: `uk-${Date.now()}-1`,
        name: 'UK Tech Ltd',
        registrationNumber: '12345678',
        industry: 'Technology',
        location: 'London, UK',
        employees: '10-50',
        website: 'https://uktech.co.uk',
        opportunityScore: 70,
        riskScore: 30
      }
    ];

    await query(
      `INSERT INTO activity_log (user_id, text, type) 
       VALUES ($1, $2, 'system')`,
      [req.userId, `Searched UK companies (${mockUKCompanies.length} results)`]
    );

    res.json(mockUKCompanies);
  })
);

export default router;

