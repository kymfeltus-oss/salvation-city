"use client";

import { useCallback, useState } from "react";
import { getClientAppUrl } from "@/lib/client-api";
import { useLiveSeedWallet } from "@/lib/useLiveSeedWallet";

type UseIanCraigLiveSeedActionsOptions = {
  /** Opens the in-stream credit sheet when the balance needs a top-up. */
  onOpenCreditSheet?: () => void;
};

/**
 * Live wallet and monetization handlers.
 * - `handleAddSeeds` opens the canonical in-stream credit sheet.
 * - `handleSowSeed` → POST `/api/live/seeds/sow` (free taps, then 1 seed each)
 */
export function useIanCraigLiveSeedActions({
  onOpenCreditSheet,
}: UseIanCraigLiveSeedActionsOptions = {}) {
  const wallet = useLiveSeedWallet();
  const [isSowing, setIsSowing] = useState(false);
  const [sowError, setSowError] = useState<string | null>(null);

  const handleAddSeeds = useCallback(() => {
    onOpenCreditSheet?.();
  }, [onOpenCreditSheet]);

  const handleSowSeed = useCallback(async () => {
    setIsSowing(true);
    setSowError(null);

    try {
      const response = await fetch(`${getClientAppUrl()}/api/live/seeds/sow`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });

      const data = (await response.json()) as {
        balance?: number;
        usedFreeTaps?: number;
        error?: string;
      };

      if (response.status === 401) {
        setSowError("Sign in to sow a seed.");
        return;
      }

      if (response.status === 402) {
        setSowError(data.error ?? "Add more credits to keep interacting.");
        handleAddSeeds();
        return;
      }

      if (!response.ok) {
        setSowError(data.error ?? "Unable to sow a seed.");
        return;
      }

      if (typeof data.balance === "number") {
        wallet.setBalance(data.balance);
      }

      if (typeof data.usedFreeTaps === "number") {
        wallet.setUsedFreeTaps(data.usedFreeTaps);
      }

      await wallet.refresh();
    } catch {
      setSowError("Unable to reach the sow service.");
    } finally {
      setIsSowing(false);
    }
  }, [handleAddSeeds, wallet]);

  return {
    balance: wallet.balance,
    usedFreeTaps: wallet.usedFreeTaps,
    isLoading: wallet.isLoading,
    isSowing,
    error: wallet.error,
    sowError,
    clearSowError: () => setSowError(null),
    refresh: wallet.refresh,
    handleAddSeeds,
    handleSowSeed,
  };
}

export type IanCraigLiveSeedActions = ReturnType<typeof useIanCraigLiveSeedActions>;
