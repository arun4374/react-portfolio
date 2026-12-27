import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export type PortfolioDomain = "it" | "power";

interface DomainContextValue {
  domain: PortfolioDomain;
  setDomain: (domain: PortfolioDomain) => void;
  toggleDomain: () => void;
  isPower: boolean;
}

const DomainContext = createContext<DomainContextValue | undefined>(undefined);

export function DomainProvider({ children }: { children: ReactNode }) {
  const [domain, setDomainState] = useState<PortfolioDomain>("power");

  useEffect(() => {
    document.documentElement.setAttribute("data-domain", domain);
  }, [domain]);

  const setDomain = (next: PortfolioDomain) => setDomainState(next);
  const toggleDomain = () =>
    setDomainState((prev) => (prev === "power" ? "it" : "power"));

  return (
    <DomainContext.Provider
      value={{ domain, setDomain, toggleDomain, isPower: domain === "power" }}
    >
      {children}
    </DomainContext.Provider>
  );
}

export function useDomain() {
  const context = useContext(DomainContext);
  if (!context) {
    throw new Error("useDomain must be used within a DomainProvider");
  }
  return context;
}
