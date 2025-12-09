import express from 'express';
import {
    getModelRelationships,
    createModelRelationship,
    deleteModelRelationship
} from '../controllers/model_relationships_controller.js';

const router = express.Router();

// Get all relationships for a model
router.get('/', getModelRelationships);

// Create a new relationship
router.post('/', createModelRelationship);

// Delete a relationship
router.delete('/:id', deleteModelRelationship);

export default router;
