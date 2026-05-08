import { useMemo, useState } from "react";

const palette = {
  navbar: "#0d1b3e",
  activeTab: "#4d9fff",
  activeRowBg: "rgba(77,159,255,0.15)",
  cpu: "#e74c3c",
  ram: "#27ae60",
  gpu: "#f39c12",
  disk: "#e67e22",
  nic: "#2980b9",
  psu: "#8e44ad",
  io: "#16a085",
  mgmt: "#95a5a6",
};

const sidebarComponents = [
  { id: "CPU", label: "CPU", leftDot: "#e74c3c", status: "green" },
  { id: "GPU", label: "GPU", leftDot: "#f39c12", status: "green" },
  { id: "RAM", label: "RAM", leftDot: "#27ae60", status: "green" },
  { id: "DISK", label: "DISK", leftDot: "#e67e22", status: "green" },
  { id: "PSU", label: "Power Supply", leftDot: "#f39c12", status: "amber" },
  { id: "NIC", label: "NIC", leftDot: "#2980b9", status: "green" },
  { id: "IO CTRL", label: "IO Controller", leftDot: "#4fc3f7", status: "green" },
  { id: "MGMT", label: "Mgmt Ctrl", leftDot: "#6b7280", status: "green" },
];

const cpuLinks = [
  {
    id: "RAM",
    title: "RAM",
    subtitle: "Memory Module",
    color: "#00ff88",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "DDR5 Memory Bus",
    ifaceSubtitle: "Multi-Channel Direct",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "PCIe x16 Gen5",
    ifaceSubtitle: "Direct Lanes",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "PCIe / NVMe",
    ifaceSubtitle: "Direct + DMI→PCH→SATA",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "PCIe x8/x16",
    ifaceSubtitle: "Direct or via PCH",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "VRM Power Rail",
    ifaceSubtitle: "12V → VRM → Vcore",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "DMI / PCIe",
    ifaceSubtitle: "Via Platform Controller Hub",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#ffffff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "SMBus / eSPI / LPC",
    ifaceSubtitle: "Sideband Management",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const gpuLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "PCIe x16 Gen5",
    ifaceSubtitle1: "Direct Lanes",
    ifaceSubtitle2: "PCIe BAR0 (x16)",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "RAM",
    title: "RAM",
    subtitle: "System Memory",
    color: "#00ff88",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "PCIe DMA",
    ifaceSubtitle1: "Host Memory Access",
    ifaceSubtitle2: "BAR0 / BAR1 MMIO",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "PCIe → NVMe",
    ifaceSubtitle1: "GPUDirect Storage",
    ifaceSubtitle2: "GDS / PCIe P2P",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "PCIe P2P / RDMA",
    ifaceSubtitle1: "GPUDirect RDMA",
    ifaceSubtitle2: "GDR Port",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "PCIe Power + EPS",
    ifaceSubtitle1: "6/8-pin / 12VHPWR",
    ifaceSubtitle2: "75W Slot + 150-600W Aux",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "PCIe Switch",
    ifaceSubtitle1: "Multi-GPU Fabric",
    ifaceSubtitle2: "NVLink / NV Switch",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#ffffff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "I2C / SMBus",
    ifaceSubtitle1: "Thermal & Power Monitor",
    ifaceSubtitle2: "GPU Temp Sensor",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const ramLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "DDR5 Memory Bus",
    ifaceSubtitle1: "Multi-Channel Direct",
    ifaceSubtitle2: "DIMM Slots A1-D2",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "PCIe DMA",
    ifaceSubtitle1: "Host Device Transfer",
    ifaceSubtitle2: "BAR MMIO Region",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "DMA / Page Cache",
    ifaceSubtitle1: "Buffer Cache I/O",
    ifaceSubtitle2: "Kernel Page Pool",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "DMA Ring Buffers",
    ifaceSubtitle1: "Packet Buffer Memory",
    ifaceSubtitle2: "RX/TX Descriptor Rings",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "MMIO Mapping",
    ifaceSubtitle1: "Device Register Access",
    ifaceSubtitle2: "Memory-Mapped I/O",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#aaaaaa",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "SPD / I2C",
    ifaceSubtitle1: "DIMM Info Read",
    ifaceSubtitle2: "SPD EEPROM Addr 0x50-57",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "VRM Power Rail",
    ifaceSubtitle1: "VDDQ / VDD / VPP",
    ifaceSubtitle2: "1.1V DDR5 Rail",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const diskLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "PCIe / NVMe Direct",
    ifaceSubtitle1: "NVMe Command Queue",
    ifaceSubtitle2: "M.2 / U.2 Slot",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "RAM",
    title: "RAM",
    subtitle: "System Memory",
    color: "#00ff88",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "DMA Transfers",
    ifaceSubtitle1: "Page Cache Buffers",
    ifaceSubtitle2: "DMA Channel",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "GPUDirect Storage",
    ifaceSubtitle1: "PCIe P2P Bypass",
    ifaceSubtitle2: "GDS API Path",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "iSCSI / NFS / NVMeoF",
    ifaceSubtitle1: "Network Storage Proto",
    ifaceSubtitle2: "Port 3260 / 2049",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "SATA / SAS via PCH",
    ifaceSubtitle1: "AHCI / HBA Controller",
    ifaceSubtitle2: "SATA Port 0-7 / SAS 0-3",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "SATA Power / 12V",
    ifaceSubtitle1: "Drive Power Connector",
    ifaceSubtitle2: "5V + 12V Rail",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#ffffff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "SMART / I2C",
    ifaceSubtitle1: "Drive Health Monitor",
    ifaceSubtitle2: "SMART Attributes",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const psuLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "EPS 12V / ATX12VO",
    ifaceSubtitle1: "VRM → Vcore Delivery",
    ifaceSubtitle2: "8-pin EPS (x2)",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "PCIe Power / 12VHPWR",
    ifaceSubtitle1: "Aux GPU Power",
    ifaceSubtitle2: "6/8-pin / 16-pin 12VHPWR",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "RAM",
    title: "RAM",
    subtitle: "System Memory",
    color: "#00ff88",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "DDR VRM Rail",
    ifaceSubtitle1: "VDDQ / VPP Power",
    ifaceSubtitle2: "1.1V DDR5 Rail",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "SATA / Molex Power",
    ifaceSubtitle1: "Drive Power Delivery",
    ifaceSubtitle2: "SATA 5V+12V / Molex",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "PCIe Slot Power",
    ifaceSubtitle1: "75W via Slot",
    ifaceSubtitle2: "PCIe 3.3V + 12V",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "Motherboard 24-pin",
    ifaceSubtitle1: "ATX Main Power",
    ifaceSubtitle2: "24-pin ATX / 3.3V+5V+12V",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#ffffff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "Standby 5VSB",
    ifaceSubtitle1: "Always-On Power",
    ifaceSubtitle2: "5V Standby Rail",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const nicLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "PCIe x8/x16",
    ifaceSubtitle1: "Direct or via PCH",
    ifaceSubtitle2: "PCIe Slot 2-4",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "RAM",
    title: "RAM",
    subtitle: "System Memory",
    color: "#00ff88",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "DMA Ring Buffers",
    ifaceSubtitle1: "Packet RX/TX Queues",
    ifaceSubtitle2: "MSI-X Vectors 0-63",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "GPUDirect RDMA",
    ifaceSubtitle1: "PCIe P2P Transfer",
    ifaceSubtitle2: "GDR / RoCEv2",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "iSCSI / NVMe-oF",
    ifaceSubtitle1: "Network Storage",
    ifaceSubtitle2: "Port 3260 / 4420",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "PCIe via PCH",
    ifaceSubtitle1: "Chipset Bridge",
    ifaceSubtitle2: "DMI 3.0 / 4.0",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "PCIe Slot Power",
    ifaceSubtitle1: "75W from Slot",
    ifaceSubtitle2: "3.3V + 12V Rail",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#ffffff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "NC-SI / MCTP",
    ifaceSubtitle1: "Mgmt Network Sideband",
    ifaceSubtitle2: "Dedicated IPMI Port",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const ioCtrlLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "DMI 4.0 / PCIe",
    ifaceSubtitle1: "CPU-PCH Uplink",
    ifaceSubtitle2: "DMI x8 Gen4",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "PCIe Switch Fabric",
    ifaceSubtitle1: "Multi-GPU / Riser",
    ifaceSubtitle2: "PCIe x16 Slots",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "RAM",
    title: "RAM",
    subtitle: "System Memory",
    color: "#00ff88",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "MMIO via DMI",
    ifaceSubtitle1: "Device Memory Map",
    ifaceSubtitle2: "MMIO BAR Range",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "SATA / SAS Ports",
    ifaceSubtitle1: "AHCI / HBA Controller",
    ifaceSubtitle2: "SATA 0-7 / SAS 0-3",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "PCIe Lanes",
    ifaceSubtitle1: "Onboard / Add-in NIC",
    ifaceSubtitle2: "PCIe x4/x8 Port",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "Chipset Power Rail",
    ifaceSubtitle1: "PCH VCC / VCCIO",
    ifaceSubtitle2: "1.05V + 1.8V Rail",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "MGMT",
    title: "MGMT",
    subtitle: "BMC / iLO",
    color: "#ffffff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "eSPI / LPC Bus",
    ifaceSubtitle1: "BMC Sideband Link",
    ifaceSubtitle2: "eSPI CS0 / LPC 0x2E",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const mgmtLinks = [
  {
    id: "CPU",
    title: "CPU",
    subtitle: "Processor",
    color: "#ff4444",
    nodeX: 150,
    nodeY: 110,
    ifaceLabel: "SMBus / eSPI",
    ifaceSubtitle1: "ACPI / Thermal Data",
    ifaceSubtitle2: "SMBus Addr 0x2C",
    ifaceX: 355,
    ifaceY: 215,
  },
  {
    id: "GPU",
    title: "GPU",
    subtitle: "Graphics Unit",
    color: "#ffd700",
    nodeX: 1050,
    nodeY: 110,
    ifaceLabel: "I2C Thermal",
    ifaceSubtitle1: "GPU Temp Sensor",
    ifaceSubtitle2: "I2C Addr 0x4C-0x4F",
    ifaceX: 845,
    ifaceY: 215,
  },
  {
    id: "RAM",
    title: "RAM",
    subtitle: "System Memory",
    color: "#00ff88",
    nodeX: 120,
    nodeY: 330,
    ifaceLabel: "SPD / TS Bus",
    ifaceSubtitle1: "DIMM Inventory & Temp",
    ifaceSubtitle2: "SPD Addr 0x50-57 / TS 0x18-1F",
    ifaceX: 340,
    ifaceY: 340,
  },
  {
    id: "DISK",
    title: "DISK",
    subtitle: "Storage",
    color: "#ff8c00",
    nodeX: 1080,
    nodeY: 330,
    ifaceLabel: "SMART Passthru",
    ifaceSubtitle1: "Drive Health Data",
    ifaceSubtitle2: "SMART / IPMI SEL",
    ifaceX: 860,
    ifaceY: 340,
  },
  {
    id: "NIC",
    title: "NIC",
    subtitle: "Network Card",
    color: "#00bfff",
    nodeX: 165,
    nodeY: 570,
    ifaceLabel: "NC-SI / Dedicated",
    ifaceSubtitle1: "OOB Management Network",
    ifaceSubtitle2: "IPMI Port 623 (UDP)",
    ifaceX: 360,
    ifaceY: 500,
  },
  {
    id: "IO CTRL",
    title: "IO CTRL",
    subtitle: "I/O Controller",
    color: "#00ffff",
    nodeX: 1035,
    nodeY: 570,
    ifaceLabel: "eSPI / LPC",
    ifaceSubtitle1: "Chipset Sideband",
    ifaceSubtitle2: "eSPI CS0 / IRQ",
    ifaceX: 840,
    ifaceY: 500,
  },
  {
    id: "PSU",
    title: "PSU",
    subtitle: "Power Supply",
    color: "#ff00ff",
    nodeX: 600,
    nodeY: 635,
    ifaceLabel: "PMBus / I2C",
    ifaceSubtitle1: "Power Monitoring",
    ifaceSubtitle2: "PMBus Addr 0x58-5F",
    ifaceX: 600,
    ifaceY: 525,
  },
];

const tabs = ["Dashboard", "Connectivity", "Fault Detection", "Analytics", "Settings"];

function App() {
  const [activeComponent, setActiveComponent] = useState("CPU");
  const center = { x: 600, y: 360 };
  const showingMGMT = activeComponent === "MGMT";
  const showingIOCTRL = activeComponent === "IO CTRL";
  const showingNIC = activeComponent === "NIC";
  const showingPSU = activeComponent === "PSU";
  const showingDISK = activeComponent === "DISK";
  const showingRAM = activeComponent === "RAM";
  const showingGPU = activeComponent === "GPU";
  const mapName = showingMGMT
    ? "MGMT CONTROLLER"
    : showingIOCTRL
    ? "IO CONTROLLER"
    : showingNIC
    ? "NIC"
    : showingPSU
    ? "POWER SUPPLY"
    : showingDISK
    ? "DISK"
    : showingRAM
    ? "RAM"
    : showingGPU
    ? "GPU"
    : "CPU";
  const links = showingMGMT
    ? mgmtLinks
    : showingIOCTRL
    ? ioCtrlLinks
    : showingNIC
    ? nicLinks
    : showingPSU
    ? psuLinks
    : showingDISK
    ? diskLinks
    : showingRAM
    ? ramLinks
    : showingGPU
    ? gpuLinks
    : cpuLinks;

  const centerNode = useMemo(
    () =>
      showingMGMT
        ? { label: "MGMT", subtitle: "BMC / iLO / iDRAC" }
        : showingIOCTRL
        ? { label: "IO CTRL", subtitle: "Platform Controller Hub" }
        : showingNIC
        ? { label: "NIC", subtitle: "Network Interface Card" }
        : showingPSU
        ? { label: "PSU", subtitle: "Power Supply Unit" }
        : showingDISK
        ? { label: "DISK", subtitle: "Storage SSD / NVMe / HDD" }
        : showingRAM
        ? { label: "RAM", subtitle: "DDR5 / DDR4 Memory" }
        : showingGPU
        ? { label: "GPU", subtitle: "Graphics Processing Unit" }
        : { label: "CPU", subtitle: "Central Processing Unit" },
    [showingDISK, showingGPU, showingIOCTRL, showingMGMT, showingNIC, showingPSU, showingRAM]
  );

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0a0a1a] font-sans text-white">
      <style>{`
        * {
          scrollbar-width: thin;
          scrollbar-color: #0066ff #0a0a1a;
        }
        *::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        *::-webkit-scrollbar-track {
          background: #0a0a1a;
        }
        *::-webkit-scrollbar-thumb {
          background: #0066ff;
          border-radius: 999px;
        }
        @keyframes dashFlow {
          to {
            stroke-dashoffset: -22;
          }
        }
        @keyframes pulseDot {
          0% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 0 currentColor;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.65;
            box-shadow: 0 0 14px 4px currentColor;
          }
          100% {
            transform: scale(1);
            opacity: 1;
            box-shadow: 0 0 0 0 currentColor;
          }
        }
        .dash-flow {
          animation: dashFlow 1.7s linear infinite;
        }
        .status-dot {
          animation: pulseDot 2s ease-in-out infinite;
        }
        .component-row {
          border-left: 3px solid transparent;
          transition: all 200ms ease;
        }
        .component-row:hover {
          background: rgba(0, 102, 255, 0.1);
          border-left-color: var(--row-color);
        }
        .component-row-active {
          border-left-color: #4d9fff !important;
          background: rgba(77, 159, 255, 0.15) !important;
        }
      `}</style>

      <header
        className="relative flex h-[60px] items-center justify-between border-b px-6 backdrop-blur-md"
        style={{ backgroundColor: palette.navbar }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px]"
          style={{ background: "linear-gradient(90deg, transparent, #0066ff, transparent)" }}
        />

        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: "#0066ff", boxShadow: "0 0 14px rgba(0,102,255,0.7)" }}
          />
          <div className="text-lg font-bold tracking-[0.06em] text-white">HW Monitor Pro</div>
        </div>

        <nav className="flex items-center gap-7">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className="relative pb-1 text-sm font-medium text-white transition-colors duration-200 hover:text-[#4d9fff]"
              style={{ color: tab === "Connectivity" ? palette.activeTab : "#ffffff" }}
            >
              {tab}
              {tab === "Connectivity" ? (
                <span
                  className="absolute -bottom-[6px] left-1/2 h-[3px] w-[82%] -translate-x-1/2 rounded-full"
                  style={{ backgroundColor: "#4d9fff", boxShadow: "0 0 10px rgba(77,159,255,0.8)" }}
                />
              ) : null}
            </button>
          ))}
        </nav>

        <button type="button" className="flex items-center gap-2 text-sm font-medium text-white">
          <span className="h-7 w-7 rounded-full border border-[#4d9fff] bg-[#0a0f2e]" />
          <span>Admin ▾</span>
        </button>
      </header>

      <div className="flex h-[calc(100vh-60px)]">
        <aside
          className="relative flex w-[190px] flex-col border-r px-3 py-4"
          style={{
            backgroundColor: "#0a0f2e",
            borderRightColor: "#1a3a7a",
            boxShadow: "inset 2px 0 0 rgba(77,159,255,0.15)",
          }}
        >
          <div className="mb-3 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#4d9fff]">
            COMPONENTS
          </div>
          <div className="space-y-1">
            {sidebarComponents.map((component) => {
              const isActive = component.id === activeComponent;
              const statusColor = component.status === "amber" ? "#f59e0b" : "#22c55e";
              return (
                <button
                  key={component.id}
                  type="button"
                  onClick={() => setActiveComponent(component.id)}
                  className={`component-row flex w-full items-center justify-between rounded-r-md px-2 py-2 text-sm ${
                    isActive ? "component-row-active" : ""
                  }`}
                  style={{
                    "--row-color": component.leftDot,
                  }}
                >
                  <span className="flex items-center gap-2 text-white">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: component.leftDot }}
                    />
                    <span className={isActive ? "font-semibold text-[#4d9fff]" : "font-medium text-white"}>
                      {component.label}
                    </span>
                  </span>
                  <span
                    className="status-dot inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: statusColor, color: statusColor }}
                  />
                </button>
              );
            })}
          </div>
          <div className="mt-auto flex items-center gap-2 px-2 text-xs text-[#8899bb]">
            <span className="status-dot inline-block h-2 w-2 rounded-full bg-[#00e676] text-[#00e676]" />
            <span>All Systems Monitored</span>
          </div>
        </aside>

        <main
          className="flex-1 overflow-auto p-8"
          style={{
            backgroundColor: "#080d1f",
            backgroundImage:
              "radial-gradient(ellipse at 30% 50%, rgba(0,102,255,0.08) 0%, rgba(8,13,31,0.95) 65%, #080d1f 100%)",
          }}
        >
          <div className="mb-6 flex items-start justify-between">
            <h1 className="text-3xl font-bold tracking-[0.05em] text-white">
              {mapName} — Physical Connectivity Map
            </h1>
            <div className="flex gap-2">
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{
                  background: "linear-gradient(90deg, #00c853, #00e676)",
                  boxShadow: "0 0 16px rgba(0,230,118,0.35)",
                }}
              >
                Online
              </span>
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: "#0066ff", boxShadow: "0 0 14px rgba(0,102,255,0.45)" }}
              >
                7 Connections
              </span>
            </div>
          </div>

          <section
            className="relative rounded-2xl border p-6 shadow-sm"
            style={{
              backgroundColor: "#070c1e",
              borderColor: "#1a3a7a",
              boxShadow: "inset 0 0 40px rgba(0,102,255,0.05), 0 0 60px rgba(0,102,255,0.1)",
            }}
          >
            <div
              className="absolute left-6 right-6 top-0 h-[1px]"
              style={{ background: "linear-gradient(90deg, transparent, #4d9fff, transparent)" }}
            />
            <div className="mx-auto max-w-[1200px]">
              <svg viewBox="0 0 1200 700" className="h-auto w-full" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <filter id="cpuGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="1 0 0 0 0  0 0.4 0 0 0  0 0 0.6 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="gpuGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="1.2 0 0 0 0  0 1.1 0 0 0  0 0 0.2 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="ramGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="0.2 0 0 0 0  0 1.2 0 0 0  0 0 0.65 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="diskGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="1.2 0 0 0 0  0 0.65 0 0 0  0 0 0.15 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="psuGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="1.1 0 0 0 0  0 0.15 0 0 0  0 0 1.1 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="nicGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="0.2 0 0 0 0  0 0.85 0 0 0  0 0 1.2 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="ioCtrlGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="0.15 0 0 0 0  0 1.15 0 0 0  0 0 1.15 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                  <filter id="mgmtGlow" x="-80%" y="-80%" width="280%" height="280%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="0.85 0 0 0 0  0 0.85 0 0 0  0 0 0.85 0 0  0 0 0 1 0"
                      result="coloredBlur"
                    />
                    <feComposite in="coloredBlur" in2="SourceGraphic" operator="over" />
                  </filter>
                </defs>

                <text x="600" y="50" fill="#ffffff" fontSize="30" fontWeight="800" letterSpacing="2.2" textAnchor="middle">
                  {showingMGMT
                    ? "MGMT CONTROLLER — CONNECTIVITY MAP"
                    : showingIOCTRL
                    ? "IO CONTROLLER — CONNECTIVITY MAP"
                    : showingNIC
                    ? "NIC — CONNECTIVITY MAP"
                    : showingPSU
                    ? "POWER SUPPLY — CONNECTIVITY MAP"
                    : showingDISK
                    ? "DISK — CONNECTIVITY MAP"
                    : showingRAM
                    ? "RAM — CONNECTIVITY MAP"
                    : showingGPU
                    ? "GPU — CONNECTIVITY MAP"
                    : "CPU — PHYSICAL BUS / INTERFACE CONNECTIVITY"}
                </text>
                <text x="600" y="80" fill="#9ca3af" fontSize="13" textAnchor="middle">
                  {showingMGMT
                    ? "Baseboard Management Controller (BMC / iLO / iDRAC) — Physical Interconnects & Port Mapping"
                    : showingIOCTRL
                    ? "I/O Controller (PCH / Chipset) — Physical Interconnects & Port Mapping"
                    : showingNIC
                    ? "Network Interface Card — Physical Interconnects & Port Mapping"
                    : showingPSU
                    ? "Power Supply Unit — Physical Interconnects & Power Rail Mapping"
                    : showingDISK
                    ? "Storage (SSD / NVMe / HDD) — Physical Interconnects & Port Mapping"
                    : showingRAM
                    ? "Memory Module — Physical Interconnects & Port Mapping"
                    : showingGPU
                    ? "Graphics Processing Unit — Physical Interconnects & Port Mapping"
                    : "Realistic Server Hardware Architecture — Physical Interconnects"}
                </text>

                {links.map((node) => (
                  <g key={`${node.id}-line`}>
                    <line
                      className="dash-flow"
                      x1={node.nodeX}
                      y1={node.nodeY}
                      x2={node.ifaceX}
                      y2={node.ifaceY}
                      stroke={node.color}
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      strokeLinecap="round"
                    />
                    <line
                      className="dash-flow"
                      x1={node.ifaceX}
                      y1={node.ifaceY}
                      x2={center.x}
                      y2={center.y}
                      stroke={node.color}
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                <rect
                  x={center.x - 120}
                  y={center.y - 55}
                  width="240"
                  height="110"
                  rx="18"
                  fill={
                    showingMGMT
                      ? "#444444"
                      : showingIOCTRL
                      ? "#00ffff"
                      : showingNIC
                      ? "#00bfff"
                      : showingPSU
                      ? "#ff00ff"
                      : showingDISK
                      ? "#ff8c00"
                      : showingRAM
                      ? "#00ff88"
                      : showingGPU
                      ? "#ffd700"
                      : "#e74c3c"
                  }
                  filter={
                    showingMGMT
                      ? "url(#mgmtGlow)"
                      : showingIOCTRL
                      ? "url(#ioCtrlGlow)"
                      : showingNIC
                      ? "url(#nicGlow)"
                      : showingPSU
                      ? "url(#psuGlow)"
                      : showingDISK
                      ? "url(#diskGlow)"
                      : showingRAM
                      ? "url(#ramGlow)"
                      : showingGPU
                      ? "url(#gpuGlow)"
                      : "url(#cpuGlow)"
                  }
                />
                <text
                  x={center.x}
                  y={center.y - 8}
                  fill={
                    showingRAM || showingGPU || showingDISK || showingPSU || showingNIC || showingIOCTRL
                      || showingMGMT
                      ? "#111111"
                      : "#ffffff"
                  }
                  fontSize="34"
                  fontWeight="800"
                  textAnchor="middle"
                >
                  {centerNode.label}
                </text>
                <text
                  x={center.x}
                  y={center.y + 20}
                  fill={showingMGMT ? "#ffffff" : showingRAM || showingGPU || showingDISK || showingPSU || showingNIC || showingIOCTRL ? "#111111" : "#ffffff"}
                  fontSize="12"
                  textAnchor="middle"
                >
                  {centerNode.subtitle}
                </text>

                {links.map((node) => (
                  <g key={`${node.id}-peripheral`}>
                    <rect
                      x={node.nodeX - 95}
                      y={node.nodeY - 42}
                      width="190"
                      height="84"
                      rx="12"
                      fill="#000000"
                      stroke={node.color}
                      strokeWidth="2"
                    />
                    <text
                      x={node.nodeX}
                      y={node.nodeY - 8}
                      fill={node.color}
                      fontSize="24"
                      fontWeight="800"
                      textAnchor="middle"
                    >
                      {node.title}
                    </text>
                    <text x={node.nodeX} y={node.nodeY + 16} fill="#9ca3af" fontSize="12" textAnchor="middle">
                      {node.subtitle}
                    </text>
                  </g>
                ))}

                {links.map((node) => (
                  <g key={`${node.id}-iface`}>
                    <rect
                      x={node.ifaceX - 105}
                      y={node.ifaceY - 30}
                      width="210"
                      height="60"
                      rx="10"
                      fill="#000000"
                      stroke={node.color}
                      strokeWidth="2"
                    />
                    <text
                      x={node.ifaceX}
                      y={node.ifaceY - 9}
                      fill={node.color}
                      fontSize="13"
                      fontWeight="800"
                      textAnchor="middle"
                    >
                      {node.ifaceLabel}
                    </text>
                    <text x={node.ifaceX} y={node.ifaceY + 5} fill="#9ca3af" fontSize="10" textAnchor="middle">
                      {node.ifaceSubtitle1 || node.ifaceSubtitle}
                    </text>
                    <text
                      x={node.ifaceX}
                      y={node.ifaceY + 18}
                      fill={showingRAM ? "#ffd700" : node.color}
                      fontSize="10"
                      fontWeight="800"
                      textAnchor="middle"
                    >
                      {node.ifaceSubtitle2 || ""}
                    </text>
                  </g>
                ))}

                <text x="600" y="686" fill="#9ca3af" fontSize="12" textAnchor="middle">
                  {showingRAM
                    ? "- - - - Dotted Line = Physical Connectivity | Each color matches its component | Yellow text = Port / Channel info"
                    : "- - - - Dotted Line = Physical Bus / Interface Connectivity | Each color matches its component"}
                </text>
              </svg>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
