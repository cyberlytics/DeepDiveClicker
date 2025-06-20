**User Story:**  
As a user, I want to save my game progress manually or automatically in a file so that I can continue my game later without losing progress.

**Acceptance Criteria:**
- Given I perform a save action, when the save is triggered, then the current state (currency, upgrades, depth) should be written to a file.
- Given I start the game, when I load a previous game state, then the saved currency, upgrades, and depth should be restored.
- Given a time interval or in-game action occurs, when auto-save is enabled, then the game should automatically save progress.
