// Vercel serverless endpoint skeleton: install official Dodo SDK before use.
// Set DODO_API_KEY, DODO_PRODUCT_ID, DODO_ENVIRONMENT and SITE_URL in Vercel env.
// Do not expose API keys in client-side JavaScript.
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 if(!process.env.DODO_API_KEY||!process.env.DODO_PRODUCT_ID)return res.status(503).json({error:'Payments not configured'});
 // TODO: use official Dodo SDK Checkout Sessions; create session with allowlisted product ID;
 // validate origin/rate-limit, never trust arbitrary client product IDs.
 return res.status(501).json({error:'Complete integration with Dodo SDK, server validation and webhook verification before enabling.'});
}
