import { getFranchiseeById, getAtmsByFranchisee, type Franchisee, type Atm } from "@/lib/data";
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { User, Phone, Landmark, Building, Wrench, MapPin, Hash, Shield, Car, Book, CreditCard, Briefcase, UserSquare, Lock, File } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type InfoItemProps = {
  icon: React.ReactNode;
  label: string;
  value: string | React.ReactNode;
};

function InfoItem({ icon, label, value }: InfoItemProps) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 text-muted-foreground pt-1">{icon}</div>
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-md font-semibold">{value}</p>
      </div>
    </div>
  );
}

function AtmDetails({ atm }: { atm: Atm }) {
  return (
    <AccordionContent>
      <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-4">
          <h4 className="font-semibold text-md">Location Details</h4>
          <InfoItem icon={<MapPin size={16} />} label="Address" value={atm.address} />
          <InfoItem icon={<Landmark size={16} />} label="Landlord" value={`${atm.landlord.name} (${atm.landlord.mobile})`} />
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-md">Engineer Contacts</h4>
          <InfoItem icon={<Wrench size={16} />} label="Machine Engineer" value={`${atm.engineers.machine.name} (${atm.engineers.machine.mobile})`} />
          <InfoItem icon={<Wrench size={16} />} label="Link Engineer" value={`${atm.engineers.link.name} (${atm.engineers.link.mobile})`} />
          <InfoItem icon={<Wrench size={16} />} label="UPS Engineer" value={`${atm.engineers.ups.name} (${atm.engineers.ups.mobile})`} />
        </div>
        
        <div className="space-y-4">
            <h4 className="font-semibold text-md">Technical Details</h4>
            <InfoItem icon={<Lock size={16} />} label="Vault Lock Type" value={atm.vaultLockType} />
            <InfoItem icon={<MapPin size={16} />} label="Latitude" value={String(atm.latitude)} />
            <InfoItem icon={<MapPin size={16} />} label="Longitude" value={String(atm.longitude)} />
        </div>
      </div>
    </AccordionContent>
  );
}

export default async function FranchiseeDetailPage({ params }: { params: { id: string } }) {
  const franchisee = await getFranchiseeById(params.id);
  
  if (!franchisee) {
    notFound();
  }

  const atms = await getAtmsByFranchisee(franchisee.id);

  const documentInfo = [
    { icon: <File size={16}/>, label: 'Franchisee Photo', value: franchisee.franchiseePhotoUrl },
    { icon: <File size={16}/>, label: 'Aadhar Card', value: franchisee.aadharPhotoUrl },
    { icon: <File size={16}/>, label: 'PAN Card', value: franchisee.panPhotoUrl },
    { icon: <File size={16}/>, label: 'Trade License', value: franchisee.tradeLicensePhotoUrl },
    { icon: <File size={16}/>, label: 'Vehicle Photo', value: franchisee.vehiclePhotoUrl },
    { icon: <File size={16}/>, label: 'RC Book', value: franchisee.rcBookPhotoUrl },
    { icon: <File size={16}/>, label: 'Payout Account', value: franchisee.payoutAccountPhotoUrl },
    { icon: <File size={16}/>, label: 'Settlement Account', value: franchisee.settlementAccountPhotoUrl },
  ].filter(doc => doc.value);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={franchisee.franchiseePhotoUrl} alt={franchisee.name} />
              <AvatarFallback>{franchisee.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="flex items-center gap-2">
                {franchisee.name}
              </CardTitle>
              <CardDescription>Franchisee Profile Information</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <InfoItem icon={<Phone size={16} />} label="Mobile Number" value={franchisee.mobile} />
            <InfoItem icon={<User size={16} />} label="Relative" value={`${franchisee.relativeName} (${franchisee.relativeMobile})`} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="text-primary" />
            Legal Information
          </CardTitle>
          <CardDescription>Franchisee's legal and tax identification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <InfoItem icon={<CreditCard size={16} />} label="Aadhar Number" value={franchisee.aadharNumber} />
            <InfoItem icon={<CreditCard size={16} />} label="PAN Number" value={franchisee.panNumber} />
            <div>
              <h4 className="font-semibold mb-2 text-md">Trade License</h4>
              <div className="space-y-4 pl-8 relative">
                 <div className="absolute left-0 top-0 pt-1 text-muted-foreground"><Briefcase size={16}/></div>
                 <InfoItem icon={<UserSquare size={16} />} label="Proprietor/Firm" value={franchisee.tradeLicense.proprietor} />
                 <InfoItem icon={<Hash size={16} />} label="License Name" value={franchisee.tradeLicense.name} />
                 <InfoItem icon={<Hash size={16} />} label="License Number" value={franchisee.tradeLicense.number} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {documentInfo.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <File className="text-primary" />
                Uploaded Documents
            </CardTitle>
            <CardDescription>Associated franchisee documents.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {documentInfo.map(doc => <InfoItem key={doc.label} {...doc} />)}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car className="text-primary" />
            Vehicle Details
          </CardTitle>
          <CardDescription>Franchisee's vehicle information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <InfoItem icon={<Car size={16} />} label="Vehicle Number" value={franchisee.vehicleNumber} />
            <InfoItem icon={<Book size={16} />} label="RC Book Number" value={franchisee.rcBookNumber} />
            <InfoItem icon={<Car size={16} />} label="Vehicle Type" value={franchisee.vehicleType} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Landmark className="text-primary" />
            Account Details
          </CardTitle>
          <CardDescription>Payout and Settlement Accounts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-semibold mb-2">Payout Account</h3>
              <div className="space-y-4">
                <InfoItem icon={<Hash size={16} />} label="Account Number" value={franchisee.payoutAccount.number} />
                <InfoItem icon={<Shield size={16} />} label="IFSC Code" value={franchisee.payoutAccount.ifsc} />
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Settlement Account</h3>
              <div className="space-y-4">
                <InfoItem icon={<Hash size={16} />} label="Account Number" value={franchisee.settlementAccount.number} />
                <InfoItem icon={<Shield size={16} />} label="IFSC Code" value={franchisee.settlementAccount.ifsc} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="text-primary" />
            ATM Sites ({atms.length})
          </CardTitle>
          <CardDescription>All ATM sites managed by this franchisee.</CardDescription>
        </CardHeader>
        <CardContent>
          {atms.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {atms.map((atm) => (
                <AccordionItem value={atm.id} key={atm.id}>
                  <AccordionTrigger>
                    <div className="flex items-center gap-4 text-left">
                        <MapPin className="text-accent" />
                        <div>
                            <p className="font-semibold">{atm.location}</p>
                            <p className="text-sm text-muted-foreground">Site ID: {atm.siteId} / Machine ID: {atm.machineId}</p>
                        </div>
                    </div>
                  </AccordionTrigger>
                  <AtmDetails atm={atm} />
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-muted-foreground">No ATM sites found for this franchisee.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
