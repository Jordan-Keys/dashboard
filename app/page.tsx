"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Search,
  Download,
  Code,
  FileText,
  Lightbulb,
  FileEdit,
  BookOpen,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Folder,
  ChevronLeft,
  ChevronRightIcon,
  Info,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const categoryData = {
  demographic: {
    name: "Demographic & Social",
    subcategories: {
      population: { name: "Population size, density, and distribution", variables: ["by age", "sex", "location"] },
      vital: { name: "Vital statistics", variables: ["births", "deaths", "marriages", "fertility"] },
      household: { name: "Household characteristics", variables: ["size", "composition", "dependency ratios"] },
      education: { name: "Education", variables: ["literacy rates", "enrolment", "attainment", "dropout"] },
      health: { name: "Health indicators", variables: ["life expectancy", "disease prevalence", "immunization"] },
      migration: {
        name: "Migration and urbanization patterns",
        variables: ["rural-urban migration", "urbanization rates"],
      },
    },
  },
  economic: {
    name: "Economic",
    subcategories: {
      national_accounts: { name: "National Accounts", variables: ["GDP", "GNP", "sectoral contributions"] },
      employment: { name: "Employment and labour markets", variables: ["wages", "unemployment", "informal sector"] },
      prices: { name: "Prices and inflation", variables: ["CPI", "PPI"] },
      trade: { name: "Trade and balance of payments", variables: ["exports", "imports", "terms of trade"] },
      public_finance: { name: "Public finance", variables: ["government revenues", "expenditures", "debt"] },
      investment: {
        name: "Investment and savings",
        variables: ["domestic investment", "foreign investment", "savings rate"],
      },
    },
  },
  agriculture: {
    name: "Agriculture & Rural",
    subcategories: {
      crop_production: { name: "Crop production", variables: ["food crops", "cash crops"] },
      livestock: { name: "Livestock, poultry, and fisheries", variables: ["cattle", "poultry", "fish production"] },
      land_use: { name: "Land use and irrigation", variables: ["arable land", "irrigation coverage"] },
      inputs: { name: "Agricultural inputs", variables: ["fertilizer use", "mechanization"] },
      extension: { name: "Extension services coverage", variables: ["farmer training", "technical support"] },
      rural_dev: { name: "Rural development indicators", variables: ["poverty rates", "access to markets"] },
    },
  },
  industrial: {
    name: "Industrial & Business",
    subcategories: {
      manufacturing: {
        name: "Manufacturing output",
        variables: ["industrial production indices", "capacity utilization"],
      },
      mining: { name: "Mining and quarrying", variables: ["mineral production", "mining licenses"] },
      construction: { name: "Construction sector", variables: ["building permits", "construction value"] },
      energy: { name: "Energy production and consumption", variables: ["electricity", "petroleum", "renewables"] },
      ict: { name: "ICT and innovation indicators", variables: ["internet penetration", "mobile subscriptions"] },
      msmes: { name: "MSMEs and formal sector", variables: ["business registration", "employment"] },
    },
  },
  infrastructure: {
    name: "Infrastructure & Transport",
    subcategories: {
      transport: {
        name: "Road networks, railways, air transport",
        variables: ["road density", "railway coverage", "air traffic"],
      },
      traffic: { name: "Traffic and freight movement", variables: ["passenger traffic", "cargo volume"] },
      communication: { name: "Communication infrastructure", variables: ["telecom coverage", "internet access"] },
      housing: { name: "Housing and urban development", variables: ["housing units", "urban planning"] },
      utilities: { name: "Public works and utilities", variables: ["electricity connections", "piped water"] },
    },
  },
  environment: {
    name: "Environment & Natural",
    subcategories: {
      forest: { name: "Forest cover", variables: ["forest area", "deforestation rates"] },
      water: { name: "Water resources", variables: ["lakes", "rivers", "groundwater"] },
      land: { name: "Land degradation", variables: ["soil fertility", "erosion rates"] },
      biodiversity: {
        name: "Biodiversity and protected areas",
        variables: ["species count", "protected area coverage"],
      },
      waste: { name: "Waste management", variables: ["waste generation", "pollution levels"] },
      climate: { name: "Climate change indicators", variables: ["rainfall", "temperature", "carbon emissions"] },
    },
  },
  governance: {
    name: "Governance & Public Service",
    subcategories: {
      electoral: { name: "Electoral data", variables: ["voter registration", "election results"] },
      public_sector: { name: "Public sector employment", variables: ["civil service", "government workforce"] },
      budget: {
        name: "Budget allocation by sector",
        variables: ["education budget", "health budget", "infrastructure budget"],
      },
      service_delivery: { name: "Service delivery indicators", variables: ["education", "health", "justice"] },
      corruption: { name: "Corruption perception", variables: ["accountability indicators", "transparency index"] },
    },
  },
  science: {
    name: "Science & Tech",
    subcategories: {
      rd: { name: "Research and development", variables: ["R&D expenditure", "research output"] },
      patents: { name: "Patents and innovations", variables: ["patent applications", "innovation index"] },
      ict_adoption: { name: "ICT adoption", variables: ["mobile", "internet", "e-government"] },
      stem: { name: "STEM education indicators", variables: ["STEM graduates", "technical education"] },
    },
  },
  international: {
    name: "International & Regional",
    subcategories: {
      trade_flows: { name: "EAC, COMESA, AfCFTA trade flows", variables: ["regional exports", "regional imports"] },
      fdi: { name: "Foreign direct investment", variables: ["FDI inflows", "FDI stock"] },
      aid: { name: "Aid and donor funding", variables: ["development aid", "donor contributions"] },
      remittances: { name: "Remittances", variables: ["worker remittances", "diaspora contributions"] },
    },
  },
}

const mockDocuments: {
  [category: string]: {
    [subcategory: string]: Array<{
      id: number
      title: string
      type: string
      size: string
      description: string
    }>
  }
} = {
  demographic: {
    population: [
      { id: 1, title: "Population Census 2024", type: "PDF", size: "2.1 MB", description: "Detailed census data by age, sex, and location." },
      { id: 2, title: "Population Distribution Map", type: "Excel", size: "1.2 MB", description: "Geospatial distribution of population." },
    ],
    vital: [
      { id: 3, title: "Vital Statistics Annual Report", type: "PDF", size: "2.5 MB", description: "Births, deaths, marriages, and fertility rates." },
    ],
    household: [
      { id: 4, title: "Household Survey 2024", type: "PDF", size: "3.0 MB", description: "Household size, composition, and dependency ratios." },
    ],
    education: [
      { id: 5, title: "Education Statistics", type: "Excel", size: "1.8 MB", description: "Literacy rates, enrolment, attainment, dropout." },
    ],
    health: [
      { id: 6, title: "Health Indicators Report", type: "PDF", size: "2.2 MB", description: "Life expectancy, disease prevalence, immunization." },
    ],
    migration: [
      { id: 7, title: "Migration Patterns", type: "PDF", size: "1.6 MB", description: "Rural-urban migration and urbanization rates." },
    ],
  },
  economic: {
    national_accounts: [
      { id: 8, title: "GDP & GNP Report", type: "PDF", size: "2.7 MB", description: "National accounts and sectoral contributions." },
    ],
    employment: [
      { id: 9, title: "Labour Market Survey", type: "Excel", size: "1.9 MB", description: "Wages, unemployment, informal sector." },
    ],
    prices: [
      { id: 10, title: "Inflation Trends", type: "PDF", size: "1.5 MB", description: "CPI and PPI statistics." },
    ],
    trade: [
      { id: 11, title: "Trade Balance Report", type: "PDF", size: "2.3 MB", description: "Exports, imports, terms of trade." },
    ],
    public_finance: [
      { id: 12, title: "Public Finance Statement", type: "PDF", size: "2.9 MB", description: "Government revenues, expenditures, debt." },
    ],
    investment: [
      { id: 13, title: "Investment & Savings Data", type: "Excel", size: "1.7 MB", description: "Domestic and foreign investment, savings rate." },
    ],
  },
  agriculture: {
    crop_production: [
      { id: 14, title: "Crop Production Data 2024", type: "Excel", size: "2.0 MB", description: "Data on food and cash crop production." },
    ],
    livestock: [
      { id: 15, title: "Livestock Census 2024", type: "PDF", size: "2.4 MB", description: "Cattle, poultry, and fish production statistics." },
    ],
    land_use: [
      { id: 16, title: "Land Use and Irrigation Report", type: "PDF", size: "2.8 MB", description: "Arable land and irrigation coverage data." },
    ],
    inputs: [
      { id: 17, title: "Agricultural Inputs Survey", type: "Excel", size: "1.6 MB", description: "Fertilizer use and mechanization data." },
    ],
    extension: [
      { id: 18, title: "Extension Services Coverage 2024", type: "PDF", size: "2.1 MB", description: "Farmer training and technical support data." },
    ],
    rural_dev: [
      { id: 19, title: "Rural Development Indicators 2024", type: "Excel", size: "1.9 MB", description: "Poverty rates and access to markets data." },
    ],
  },
  industrial: {
    manufacturing: [
      { id: 20, title: "Manufacturing Output Report 2024", type: "PDF", size: "2.6 MB", description: "Industrial production indices and capacity utilization." },
    ],
    mining: [
      { id: 21, title: "Mining and Quarrying Statistics", type: "Excel", size: "1.7 MB", description: "Mineral production and mining licenses data." },
    ],
    construction: [
      { id: 22, title: "Construction Sector Report 2024", type: "PDF", size: "2.3 MB", description: "Building permits and construction value data." },
    ],
    energy: [
      { id: 23, title: "Energy Production and Consumption 2024", type: "Excel", size: "2.5 MB", description: "Electricity, petroleum, and renewables data." },
    ],
    ict: [
      { id: 24, title: "ICT and Innovation Indicators 2024", type: "PDF", size: "2.0 MB", description: "Internet penetration and mobile subscriptions data." },
    ],
    msmes: [
      { id: 25, title: "MSMEs and Formal Sector Survey 2024", type: "Excel", size: "1.8 MB", description: "Business registration and employment data." },
    ],
  },
  infrastructure: {
    transport: [
      { id: 26, title: "Transport Infrastructure Report 2024", type: "PDF", size: "2.4 MB", description: "Road density, railway coverage, and air traffic data." },
    ],
    traffic: [
      { id: 27, title: "Traffic and Freight Movement Statistics", type: "Excel", size: "1.9 MB", description: "Passenger traffic and cargo volume data." },
    ],
    communication: [
      { id: 28, title: "Communication Infrastructure Report 2024", type: "PDF", size: "2.2 MB", description: "Telecom coverage and internet access data." },
    ],
    housing: [
      { id: 29, title: "Housing and Urban Development Report 2024", type: "Excel", size: "2.1 MB", description: "Housing units and urban planning data." },
    ],
    utilities: [
      { id: 30, title: "Public Works and Utilities Report 2024", type: "PDF", size: "2.8 MB", description: "Electricity connections and piped water data." },
    ],
  },
  environment: {
    forest: [
      { id: 31, title: "Forest Cover and Deforestation Rates", type: "PDF", size: "2.5 MB", description: "Data on forest area and deforestation rates." },
    ],
    water: [
      { id: 32, title: "Water Resources Assessment 2024", type: "Excel", size: "1.8 MB", description: "Lakes, rivers, and groundwater data." },
    ],
    land: [
      { id: 33, title: "Land Degradation and Soil Fertility Report", type: "PDF", size: "2.6 MB", description: "Erosion rates and soil fertility data." },
    ],
    biodiversity: [
      { id: 34, title: "Biodiversity and Protected Areas Report 2024", type: "Excel", size: "2.0 MB", description: "Species count and protected area coverage data." },
    ],
    waste: [
      { id: 35, title: "Waste Management and Pollution Levels", type: "PDF", size: "2.3 MB", description: "Data on waste generation and pollution levels." },
    ],
    climate: [
      { id: 36, title: "Climate Change Indicators Report 2024", type: "Excel", size: "1.9 MB", description: "Rainfall, temperature, and carbon emissions data." },
    ],
  },
  governance: {
    electoral: [
      { id: 37, title: "Electoral Data Report 2024", type: "PDF", size: "2.1 MB", description: "Voter registration and election results data." },
    ],
    public_sector: [
      { id: 38, title: "Public Sector Employment Statistics", type: "Excel", size: "1.7 MB", description: "Civil service and government workforce data." },
    ],
    budget: [
      { id: 39, title: "Budget Allocation by Sector 2024", type: "PDF", size: "2.4 MB", description: "Education, health, and infrastructure budget data." },
    ],
    service_delivery: [
      { id: 40, title: "Service Delivery Indicators Report 2024", type: "Excel", size: "2.2 MB", description: "Education, health, and justice service delivery data." },
    ],
    corruption: [
      { id: 41, title: "Corruption Perception Index 2024", type: "PDF", size: "2.0 MB", description: "Accountability indicators and transparency index data." },
    ],
  },
  science: {
    rd: [
      { id: 42, title: "Research and Development Expenditure 2024", type: "PDF", size: "2.3 MB", description: "R&D expenditure and research output data." },
    ],
    patents: [
      { id: 43, title: "Patents and Innovations Report 2024", type: "Excel", size: "1.8 MB", description: "Patent applications and innovation index data." },
    ],
    ict_adoption: [
      { id: 44, title: "ICT Adoption Survey 2024", type: "PDF", size: "2.1 MB", description: "Mobile, internet, and e-government usage data." },
    ],
    stem: [
      { id: 45, title: "STEM Education Indicators Report 2024", type: "Excel", size: "1.9 MB", description: "STEM graduates and technical education data." },
    ],
  },
  international: {
    trade_flows: [
      { id: 46, title: "EAC, COMESA, AfCFTA Trade Flows Report 2024", type: "PDF", size: "2.5 MB", description: "Regional exports and imports data." },
    ],
    fdi: [
      { id: 47, title: "Foreign Direct Investment Report 2024", type: "Excel", size: "1.7 MB", description: "FDI inflows and stock data." },
    ],
    aid: [
      { id: 48, title: "Aid and Donor Funding Report 2024", type: "PDF", size: "2.2 MB", description: "Development aid and donor contributions data." },
    ],
    remittances: [
      { id: 49, title: "Remittances Report 2024", type: "Excel", size: "1.8 MB", description: "Worker remittances and diaspora contributions data." },
    ],
  },
}

// Helper to find a document by ID anywhere in mockDocuments
function findDocumentById(docId: number) {
  for (const category of Object.values(mockDocuments)) {
    for (const docs of Object.values(category)) {
      const doc = docs.find((d) => d.id === docId)
      if (doc) return doc
    }
  }
  return null
}

export default function DataDashboard() {
  const [selectedCategory, setSelectedCategory] = useState("economic")
  const [selectedSubcategory, setSelectedSubcategory] = useState("public_finance")
  const [selectedVariable, setSelectedVariable] = useState("")
  const [selectedYear, setSelectedYear] = useState("2024")
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  const [activeView, setActiveView] = useState("chart")
  const [selectedDocuments, setSelectedDocuments] = useState<number[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showDocumentTooltip, setShowDocumentTooltip] = useState(false)

  const documentsPerPage = 6
  const subcategoryDocs = mockDocuments[selectedCategory]?.[selectedSubcategory] ?? []
  const totalPages = Math.ceil(subcategoryDocs.length / documentsPerPage)
  const currentDocuments = subcategoryDocs.slice((currentPage - 1) * documentsPerPage, currentPage * documentsPerPage)

  const toggleCategory = (categoryId: string | number) => {
    const id = String(categoryId)
    setExpandedCategories((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
    )
  }

  const handleSubcategorySelect = (categoryId, subcategoryId) => {
    setSelectedCategory(categoryId)
    setSelectedSubcategory(subcategoryId)
    setSelectedVariable("")
  }

  const handleDocumentSelect = (docId: number) => {
    setSelectedDocuments((prev) =>
      prev.includes(docId) ? prev.filter((id) => id !== docId) : [...prev, docId]
    )
  }

  const currentCategoryData = categoryData[selectedCategory]
  const currentSubcategoryData = currentCategoryData?.subcategories[selectedSubcategory]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Uganda Data & Policy Brief Portal (WDI-style)</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input placeholder="Search indicators, sectors..." className="pl-10 w-64" />
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button variant="outline" size="sm">
              <Code className="h-4 w-4 mr-2" />
              API
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <div className="p-4">
            <h2 className="font-medium text-gray-900 mb-4">Navigation</h2>
            <div className="space-y-1">
              {Object.entries(categoryData).map(([categoryId, category]) => (
                <div key={categoryId}>
                  <button
                    onClick={() => toggleCategory(categoryId)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex items-center justify-between ${
                      selectedCategory === categoryId
                        ? "bg-blue-50 text-blue-700 border border-blue-200"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{category.name}</span>
                    {expandedCategories.includes(categoryId) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>

                  {expandedCategories.includes(categoryId) && (
                    <div className="ml-4 mt-1 space-y-1">
                      {Object.entries(category.subcategories).map(([subcategoryId, subcategory]) => (
                        <button
                          key={subcategoryId}
                          onClick={() => handleSubcategorySelect(categoryId, subcategoryId)}
                          className={`w-full text-left px-3 py-1 text-xs rounded transition-colors ${
                            selectedCategory === categoryId && selectedSubcategory === subcategoryId
                              ? "bg-blue-100 text-blue-800"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          {subcategory.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </aside>

        <main className="flex-1 p-6">
          <div className="max-w-4xl">
            {/* Indicator Header */}
            <div className="mb-6">
              {/* <h2 className="text-2xl font-semibold text-gray-900 mb-2">Indicator: GDP Growth (%)</h2>
              <p className="text-sm text-gray-600 mb-4">Source: UBOS | Definition: Annual real GDP growth rate</p>

              {/* Tabs */}
              {/* <div className="flex gap-2 mb-6">
                <Button variant="default" size="sm">
                  National
                </Button>
                <Button variant="outline" size="sm">
                  Local Government
                </Button>
                <Button variant="outline" size="sm">
                  Compare
                </Button>
              </div>

              {/* Data Values */}
              {/* <div className="grid grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs">Latest Value</CardDescription>
                    <CardTitle className="text-2xl">5.2%</CardTitle>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs">1-Year Change</CardDescription>
                    <CardTitle className="text-2xl text-green-600">+0.3</CardTitle>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs">5-Year Avg</CardDescription>
                    <CardTitle className="text-2xl">4.8%</CardTitle>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs">Update</CardDescription>
                    <CardTitle className="text-lg">Jul 2025</CardTitle>
                  </CardHeader>
                </Card>
              </div> */}

              <div className="mb-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <Select value={selectedVariable} onValueChange={setSelectedVariable}>
                      <SelectTrigger>
                        <SelectValue placeholder="Variables ▽" />
                      </SelectTrigger>
                      <SelectContent>
                        {currentSubcategoryData?.variables.map((variable, index) => (
                          <SelectItem key={index} value={variable}>
                            {variable}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500 mt-1">{currentSubcategoryData?.variables.join(", ")}</p>
                  </div>

                  <div>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger>
                        <SelectValue placeholder="Year ▽" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500 mt-1">2024, 2025</p>
                  </div>
                </div>

                {selectedVariable && (
                  <div className="mb-4 p-2 bg-blue-50 rounded text-sm text-blue-800">Selected: {selectedVariable}</div>
                )}

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {currentDocuments.map((doc) => (
                    <Card
                      key={doc.id}
                      className={`cursor-pointer transition-colors ${
                        selectedDocuments.includes(doc.id) ? "border-blue-500 bg-blue-50" : "hover:border-gray-300"
                      }`}
                      onClick={() => handleDocumentSelect(doc.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <FileText className="h-4 w-4 text-gray-500" />
                          <span className="text-xs text-gray-500">{doc.type}</span>
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="h-4 w-4 text-blue-500 cursor-pointer" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <span className="text-xs">{doc.description}</span>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <h3 className="text-sm font-medium text-gray-900 mb-1">{doc.title}</h3>
                        <p className="text-xs text-gray-500">{doc.size}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4 mb-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="text-sm text-gray-600">
                    {currentPage}/{totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Visualization Area */}
            {/* <Card className="h-96">
              <CardContent className="p-6 h-full flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-lg font-medium mb-2">
                    Visualization Area ({activeView.charAt(0).toUpperCase() + activeView.slice(1)})
                  </div>
                  <p className="text-sm">Chart, table, map, or metadata content would appear here</p>
                </div>
              </CardContent>
            </Card> */}

            {/* Footer Info */}
            {/* <div className="mt-6 text-xs text-gray-500">
              <p>Sources: UBOS, BoU, MDAs, NPA (ATMS) Last updated: Jul 2025 API v1</p>
            </div> */}
          </div>
        </main>

        <aside className="w-80 bg-white border-l border-gray-200 min-h-screen">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-medium text-gray-900">Policy Brief Panel</h2>
              <div
                className="relative"
                onMouseEnter={() => setShowDocumentTooltip(true)}
                onMouseLeave={() => setShowDocumentTooltip(false)}
              >
                <div className="relative">
                  <Folder className="h-5 w-5 text-gray-600" />
                  {selectedDocuments.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {selectedDocuments.length}
                    </span>
                  )}
                </div>

                {showDocumentTooltip && selectedDocuments.length > 0 && (
                  <div className="absolute top-6 right-0 bg-black text-white text-xs rounded p-2 whitespace-nowrap z-10 min-w-[180px]">
                    <div className="font-medium mb-1">Selected Documents:</div>
                    {selectedDocuments.map((docId) => {
                      const doc = findDocumentById(docId)
                      return doc ? (
                        <div key={docId} className="flex items-center justify-between gap-2 mb-1">
                          <span>{doc.title}</span>
                          <button
                            className="ml-2 text-red-400 hover:text-red-600 text-xs font-bold"
                            onClick={() =>
                              setSelectedDocuments((prev) => prev.filter((id) => id !== docId))
                            }
                            aria-label="Remove document"
                          >
                            ×
                          </button>
                        </div>
                      ) : null
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Policy Brief Panel */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-yellow-600" />
                    <CardTitle className="text-sm">Auto Insights (AI)</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Input placeholder="Type your insight or question here" className="text-xs" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <FileEdit className="h-4 w-4 text-blue-600" />
                    <CardTitle className="text-sm">AI Brief Builder — Export</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button size="sm" className="w-full">
                    <Download className="h-3 w-3 mr-2" />
                    Generate Brief with AI
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-green-600" />
                    <CardTitle className="text-sm">Notes & Sources</CardTitle>
                  </div>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Bookmark className="h-4 w-4 text-purple-600" />
                    <CardTitle className="text-sm">Bookmarks</CardTitle>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
