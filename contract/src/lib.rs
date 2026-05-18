use soroban_sdk::{contract, contractimpl, symbol_short, Env, Symbol};

#[contract]
pub struct TariflowContract;

#[contractimpl]
impl TariflowContract {
    /// Store a classification record on-chain
    pub fn store_classification(
        env: Env,
        product_id: String,
        hs_code: String,
        confidence: u32,
        timestamp: u64,
    ) {
        let key = Symbol::new(&env, "classification");
        
        env.storage()
            .persistent()
            .set(&(key, product_id), &(hs_code, confidence, timestamp));
    }

    /// Retrieve a classification record
    pub fn get_classification(env: Env, product_id: String) -> Option<(String, u32, u64)> {
        let key = Symbol::new(&env, "classification");
        
        env.storage()
            .persistent()
            .get(&(key, product_id))
    }

    /// Verify a classification hash
    pub fn verify_hash(env: Env, product_id: String, hash: String) -> bool {
        let stored = Self::get_classification(env.clone(), product_id);
        
        match stored {
            Some((hs_code, _, _)) => {
                // Simple hash verification (in production, use proper hashing)
                format!("{}{}", hs_code, "tariflow") == hash
            }
            None => false,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::Env;

    #[test]
    fn test_store_and_retrieve() {
        let env = Env::default();
        let contract = TariflowContract;

        contract.store_classification(
            env.clone(),
            "PROD001".to_string(),
            "8517.62".to_string(),
            85,
            1234567890,
        );

        let result = contract.get_classification(env, "PROD001".to_string());
        assert!(result.is_some());
        let (hs_code, confidence, _) = result.unwrap();
        assert_eq!(hs_code, "8517.62");
        assert_eq!(confidence, 85);
    }
}
