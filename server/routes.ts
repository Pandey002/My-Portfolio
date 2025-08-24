import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import type { GitHubRepo, GitHubUser } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      res.json({ success: true, contact });
    } catch (error) {
      res.status(400).json({ error: "Invalid contact data" });
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  // GitHub API proxy to avoid CORS issues
  app.get("/api/github/repos/:username", async (req, res) => {
    try {
      const { username } = req.params;
      const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`);
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      const repos: GitHubRepo[] = await response.json();
      
      // Filter out private repos and add additional metadata
      const publicRepos = repos
        .filter(repo => !repo.private)
        .map(repo => ({
          ...repo,
          topics: repo.topics || [],
          description: repo.description || "No description available"
        }));
      
      res.json(publicRepos);
    } catch (error) {
      console.error('GitHub API error:', error);
      res.status(500).json({ error: "Failed to fetch GitHub repositories" });
    }
  });

  // GitHub user profile
  app.get("/api/github/user/:username", async (req, res) => {
    try {
      const { username } = req.params;
      const response = await fetch(`https://api.github.com/users/${username}`);
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      const user: GitHubUser = await response.json();
      res.json(user);
    } catch (error) {
      console.error('GitHub API error:', error);
      res.status(500).json({ error: "Failed to fetch GitHub user profile" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
