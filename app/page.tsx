// import Image from "next/image";

import AppTable from "@/components/AppTable";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Home() {
  return (
    <div className="max-w-[1200px] m-[10%] mx-auto p-4 flex flex-col gap-16">
      <div className="">
        <div>
          <h1 className="text-3xl font-bold">Planner</h1>
          <p>Organização financeira pessoal simplificada</p>
        </div>
        <div className="flex gap-3">
          <div className="border-2 max-w-1/3 p-6 w-full bg-zinc-900 text-zinc-50 rounded-md mt-3">
            <p>Saldo atual</p>
            <h3 className="text-xl font-semibold text-zinc-50">R$ 10.268,32</h3>
          </div>
          <div className="border-2 max-w-1/3 p-6 w-full bg-zinc-700 text-zinc-50 rounded-md mt-3">
            <p>Gastos em Cartão de Crédito</p>
            <h3 className="text-xl font-semibold text-zinc-50">R$ 836,21</h3>
          </div>
          <div className="border-2 max-w-1/3 p-6 w-full bg-zinc-200 text-zinc-50 rounded-md mt-3">
            <p className="text-zinc-800">Gastos em PIX</p>
            <h3 className="text-xl font-semibold text-zinc-800">R$ 2.268,35</h3>
          </div>
        </div>
     
      </div>

      <AppTable title="Registros financeiros" />
    </div>
  );
}
