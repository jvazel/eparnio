import { z, type ZodType } from 'zod';
import { loginSchema, registerSchema } from '../controllers/auth.controller';
import { allocationTargetSchema, createBudgetSchema } from '../controllers/budget.controller';
import { applyBudgetTemplateBodySchema } from '../controllers/budgetTemplate.controller';
import { createEnvelopeBodySchema } from '../controllers/envelope.controller';
import {
  createWithdrawalBodySchema,
  updateWithdrawalBodySchema
} from '../controllers/goal.controller';
import { applyAutoBalanceBodySchema } from '../controllers/period.controller';
import {
  createTransactionBodySchema,
  updateTransactionBodySchema
} from '../controllers/transaction.controller';

type JsonSchemaObject = Record<string, unknown>;

/**
 * Convertit un schéma Zod v4 en schéma JSON compatible OpenAPI 3.1.0.
 */
export function zodToOpenApiSchema(schema: ZodType): JsonSchemaObject {
  const raw = z.toJSONSchema(schema, {
    target: 'draft-2020-12',
    unrepresentable: 'any'
  }) as JsonSchemaObject;
  const { $schema: _ignored, ...rest } = raw;
  return rest;
}

const jsonBody = (schemaRef: string) => ({
  required: true,
  content: {
    'application/json': {
      schema: { $ref: `#/components/schemas/${schemaRef}` }
    }
  }
});

const authSecurity = [{ bearerAuth: [] }, { cookieAuth: [] }];

let cachedSpec: JsonSchemaObject | null = null;

/**
 * Construit la spécification OpenAPI 3.1.0 d'Eparnio à partir des schémas Zod v4 existants.
 */
export function buildOpenApiSpec(serverUrl = '/api'): JsonSchemaObject {
  if (cachedSpec && serverUrl === '/api') {
    return cachedSpec;
  }

  const spec: JsonSchemaObject = {
    openapi: '3.1.0',
    info: {
      title: 'Eparnio API',
      version: '0.19.7',
      description:
        'API REST de gestion budgétaire Base Zéro personnelle et partagée (Mobile-First PWA & Android Capacitor). Schémas générés automatiquement depuis Zod v4.'
    },
    servers: [{ url: serverUrl, description: 'Serveur API Eparnio' }],
    tags: [
      { name: 'Health', description: 'Santé et diagnostic de l’API' },
      { name: 'Auth', description: 'Inscription, connexion JWT, cookies HttpOnly et profil' },
      { name: 'Budgets', description: 'Espaces budgétaires personnels et partagés' },
      { name: 'Periods', description: 'Cycles mensuels, reconduction, clôture et équilibrage' },
      { name: 'Envelopes', description: 'Piliers Base Zéro (revenus, fixes, enveloppes, épargne)' },
      { name: 'Transactions', description: 'Dépenses et revenus saisis au fil de l’eau' },
      { name: 'Goals', description: 'Objectifs d’épargne et retraits' },
      { name: 'Analytics', description: 'Synthèses, tendances, calendrier et prévisions' },
      { name: 'Export / Import', description: 'Sauvegarde JSON v2 et exports CSV' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'eparnio_access_token'
        }
      },
      schemas: {
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'object',
              properties: {
                code: { type: 'string' },
                message: { type: 'string' },
                details: {}
              },
              required: ['code', 'message']
            }
          },
          required: ['error']
        },
        RegisterRequest: zodToOpenApiSchema(registerSchema),
        LoginRequest: zodToOpenApiSchema(loginSchema),
        CreateBudgetRequest: zodToOpenApiSchema(createBudgetSchema),
        AllocationTarget: zodToOpenApiSchema(allocationTargetSchema),
        CreateEnvelopeRequest: zodToOpenApiSchema(createEnvelopeBodySchema),
        CreateTransactionRequest: zodToOpenApiSchema(createTransactionBodySchema),
        UpdateTransactionRequest: zodToOpenApiSchema(updateTransactionBodySchema),
        CreateGoalWithdrawalRequest: zodToOpenApiSchema(createWithdrawalBodySchema),
        UpdateGoalWithdrawalRequest: zodToOpenApiSchema(updateWithdrawalBodySchema),
        ApplyAutoBalanceRequest: zodToOpenApiSchema(applyAutoBalanceBodySchema),
        ApplyBudgetTemplateRequest: zodToOpenApiSchema(applyBudgetTemplateBodySchema)
      }
    },
    paths: {
      '/health': {
        get: {
          tags: ['Health'],
          summary: 'Vérifie la santé de l’API et de MongoDB',
          responses: {
            '200': { description: 'API opérationnelle' }
          }
        }
      },
      '/auth/register': {
        post: {
          tags: ['Auth'],
          summary: 'Créer un compte utilisateur et son budget personnel initial',
          requestBody: jsonBody('RegisterRequest'),
          responses: {
            '201': { description: 'Compte créé avec token JWT et clé de récupération' },
            '400': { description: 'Erreur de validation' },
            '409': { description: 'Adresse e-mail déjà utilisée' }
          }
        }
      },
      '/auth/login': {
        post: {
          tags: ['Auth'],
          summary: 'Connecter un utilisateur (JWT + cookies HttpOnly)',
          requestBody: jsonBody('LoginRequest'),
          responses: {
            '200': { description: 'Authentification réussie' },
            '401': { description: 'Identifiants invalides' }
          }
        }
      },
      '/auth/me': {
        get: {
          tags: ['Auth'],
          summary: 'Récupérer le profil de l’utilisateur connecté',
          security: authSecurity,
          responses: {
            '200': { description: 'Profil utilisateur' },
            '401': { description: 'Non authentifié' }
          }
        }
      },
      '/budgets': {
        get: {
          tags: ['Budgets'],
          summary: 'Lister les espaces budgétaires accessibles',
          security: authSecurity,
          responses: { '200': { description: 'Liste des budgets' } }
        },
        post: {
          tags: ['Budgets'],
          summary: 'Créer un nouvel espace budgétaire (personnel ou partagé)',
          security: authSecurity,
          requestBody: jsonBody('CreateBudgetRequest'),
          responses: { '201': { description: 'Budget créé' } }
        }
      },
      '/budgets/{budgetId}/periods/by-month': {
        get: {
          tags: ['Periods'],
          summary: 'Récupérer ou initialiser par reconduction la période du mois demandé',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'year', in: 'query', required: true, schema: { type: 'integer' } },
            { name: 'month', in: 'query', required: true, schema: { type: 'integer', minimum: 1, maximum: 12 } }
          ],
          responses: { '200': { description: 'Période budgétaire et ses enveloppes' } }
        }
      },
      '/periods/{periodId}/envelopes': {
        get: {
          tags: ['Envelopes'],
          summary: 'Lister les postes d’une période budgétaire',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Liste des enveloppes et synthèse' } }
        },
        post: {
          tags: ['Envelopes'],
          summary: 'Créer un poste (revenu, charge fixe, enveloppe variable ou épargne)',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('CreateEnvelopeRequest'),
          responses: { '201': { description: 'Poste créé et synthèse recalculée' } }
        }
      },
      '/periods/{periodId}/transactions': {
        get: {
          tags: ['Transactions'],
          summary: 'Lister les transactions d’une période',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Liste des transactions' } }
        },
        post: {
          tags: ['Transactions'],
          summary: 'Enregistrer une transaction dans une enveloppe',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('CreateTransactionRequest'),
          responses: { '201': { description: 'Transaction créée' } }
        }
      },
      '/periods/{periodId}/transactions/{id}': {
        patch: {
          tags: ['Transactions'],
          summary: 'Modifier une transaction existante',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('UpdateTransactionRequest'),
          responses: { '200': { description: 'Transaction mise à jour' } }
        },
        delete: {
          tags: ['Transactions'],
          summary: 'Supprimer une transaction',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Transaction supprimée' } }
        }
      },
      '/budgets/{budgetId}/goals/{id}/withdrawals': {
        post: {
          tags: ['Goals'],
          summary: 'Enregistrer un retrait sur un objectif d’épargne',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('CreateGoalWithdrawalRequest'),
          responses: { '201': { description: 'Retrait enregistré' } }
        }
      },
      '/periods/{periodId}/analytics': {
        get: {
          tags: ['Analytics'],
          summary: 'Récupérer les indicateurs analytiques et le reste quotidien',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Analyses de la période' } }
        }
      },
      '/periods/{periodId}/auto-balance/apply': {
        post: {
          tags: ['Periods'],
          summary: 'Appliquer une suggestion d’équilibrage Base Zéro',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('ApplyAutoBalanceRequest'),
          responses: { '200': { description: 'Équilibrage appliqué' } }
        }
      },
      '/periods/{periodId}/apply-template': {
        post: {
          tags: ['Periods'],
          summary: 'Appliquer un modèle de budget à la période',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          requestBody: jsonBody('ApplyBudgetTemplateRequest'),
          responses: { '200': { description: 'Modèle appliqué' } }
        }
      },
      '/budgets/{budgetId}/export/json': {
        get: {
          tags: ['Export / Import'],
          summary: 'Exporter un budget complet au format JSON v2',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Archive JSON v2' } }
        }
      },
      '/periods/{periodId}/envelopes/{id}/rebalance-suggestion': {
        get: {
          tags: ['Envelopes'],
          summary: 'Suggérer un plan optimal de rééquilibrage (solveur Combler)',
          security: authSecurity,
          parameters: [
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'id', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Plan de rééquilibrage optimal' } }
        }
      },
      '/budgets/{budgetId}/categorize-suggest': {
        post: {
          tags: ['Payee Rules'],
          summary: 'Suggérer une enveloppe (PayeeRule ou classifieur Naïve Bayes)',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Suggestion de catégorie' } }
        }
      },
      '/budgets/{budgetId}/payee-rules/suggestions': {
        get: {
          tags: ['Payee Rules'],
          summary: 'Lister les règles d’auto-catégorisation suggérées',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Liste des motifs récurrents sans règle' } }
        }
      },
      '/budgets/{budgetId}/periods/{periodId}/silent-drifts': {
        get: {
          tags: ['Analytics'],
          summary: 'Détecter les dérives silencieuses (Effet Latte, prix, outliers IQR)',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Alertes de dérive silencieuse' } }
        }
      },
      '/budgets/{budgetId}/periods/{periodId}/behavioral-insights': {
        get: {
          tags: ['Analytics'],
          summary: 'Analyser le rythme de dépense, la saisonnalité et les délais de remboursement',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } }
          ],
          responses: { '200': { description: 'Insights comportementaux' } }
        }
      },
      '/budgets/{budgetId}/periods/{periodId}/resilience': {
        get: {
          tags: ['Analytics'],
          summary: 'Calculer le Runway (mois de survie) et la capacité d’achat sûre',
          security: authSecurity,
          parameters: [
            { name: 'budgetId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'periodId', in: 'path', required: true, schema: { type: 'string' } },
            { name: 'checkAmount', in: 'query', required: false, schema: { type: 'number' } }
          ],
          responses: { '200': { description: 'Score de résilience et verdict d’achat' } }
        }
      }
    }
  };

  if (serverUrl === '/api') {
    cachedSpec = spec;
  }

  return spec;
}
