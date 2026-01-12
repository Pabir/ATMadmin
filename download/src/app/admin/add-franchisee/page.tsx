'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { addFranchiseeWithAtm } from '@/lib/data';
import { useRouter } from 'next/navigation';

const fileSchema = z.any()
  .refine((files) => files?.length == 1, "File is required.")
  .refine((files) => files?.[0]?.size <= 5000000, `Max file size is 5MB.`)
  .optional();


const formSchema = z.object({
  // Franchisee Details
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  mobile: z.string().length(10, 'Mobile number must be 10 digits.'),
  relativeName: z.string().min(2, 'Relative name must be at least 2 characters.'),
  relativeMobile: z.string().length(10, 'Mobile number must be 10 digits.'),
  
  payoutAccountNumber: z.string().min(8, 'Account number seems too short.'),
  payoutAccountIfsc: z.string().length(11, 'IFSC code must be 11 characters.'),

  settlementAccountNumber: z.string().min(8, 'Account number seems too short.'),
  settlementAccountIfsc: z.string().length(11, 'IFSC code must be 11 characters.'),

  vehicleNumber: z.string().min(6, 'Vehicle number seems too short.'),
  rcBookNumber: z.string().min(10, 'RC book number seems too short.'),
  vehicleType: z.enum(['two-wheeler', 'four-wheeler']),
  
  aadharNumber: z.string().regex(/^\d{4}\s\d{4}\s\d{4}$/, 'Aadhar number must be in XXXX XXXX XXXX format.'),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN number format.'),

  tradeLicenseName: z.string().min(3, 'Trade license name is required.'),
  tradeLicenseNumber: z.string().min(5, 'Trade license number is required.'),
  tradeLicenseProprietor: z.string().min(2, 'Proprietor name is required.'),

  // Document Uploads
  franchiseePhoto: fileSchema,
  aadharPhoto: fileSchema,
  panPhoto: fileSchema,
  tradeLicensePhoto: fileSchema,
  vehiclePhoto: fileSchema,
  rcBookPhoto: fileSchema,
  payoutAccountPhoto: fileSchema,
  settlementAccountPhoto: fileSchema,

  // ATM Details
  siteId: z.string().min(3, 'Site ID is required.'),
  machineId: z.string().min(3, 'Machine ID is required.'),
  location: z.string().min(3, 'Location is required.'),
  address: z.string().min(10, 'Address is required.'),
  latitude: z.coerce.number(),
  longitude: z.coerce.number(),
  landlordName: z.string().min(2, 'Landlord name is required.'),
  landlordMobile: z.string().length(10, 'Landlord mobile must be 10 digits.'),
  machineEngineerName: z.string().min(2, 'Engineer name is required.'),
  machineEngineerMobile: z.string().length(10, 'Engineer mobile must be 10 digits.'),
  linkEngineerName: z.string().min(2, 'Engineer name is required.'),
  linkEngineerMobile: z.string().length(10, 'Engineer mobile must be 10 digits.'),
  upsEngineerName: z.string().min(2, 'Engineer name is required.'),
  upsEngineerMobile: z.string().length(10, 'Engineer mobile must be 10 digits.'),
  vaultLockType: z.enum(['Securam', 'sng']),
});

export default function AddFranchiseePage() {
    const { toast } = useToast();
    const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      mobile: '',
      relativeName: '',
      relativeMobile: '',
      payoutAccountNumber: '',
      payoutAccountIfsc: '',
      settlementAccountNumber: '',
      settlementAccountIfsc: '',
      vehicleNumber: '',
      rcBookNumber: '',
      vehicleType: 'four-wheeler',
      aadharNumber: '',
      panNumber: '',
      tradeLicenseName: '',
      tradeLicenseNumber: '',
      tradeLicenseProprietor: '',
      siteId: '',
      machineId: '',
      location: '',
      address: '',
      latitude: 0,
      longitude: 0,
      landlordName: '',
      landlordMobile: '',
      machineEngineerName: '',
      machineEngineerMobile: '',
      linkEngineerName: '',
      linkEngineerMobile: '',
      upsEngineerName: '',
      upsEngineerMobile: '',
      vaultLockType: 'Securam',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
        const franchiseeData = {
            name: values.name,
            mobile: values.mobile,
            relativeName: values.relativeName,
            relativeMobile: values.relativeMobile,
            payoutAccount: {
                number: values.payoutAccountNumber,
                ifsc: values.payoutAccountIfsc.toUpperCase(),
            },
            settlementAccount: {
                number: values.settlementAccountNumber,
                ifsc: values.settlementAccountIfsc.toUpperCase(),
            },
            vehicleNumber: values.vehicleNumber.toUpperCase(),
            rcBookNumber: values.rcBookNumber,
            vehicleType: values.vehicleType,
            aadharNumber: values.aadharNumber,
            panNumber: values.panNumber.toUpperCase(),
            tradeLicense: {
                name: values.tradeLicenseName,
                number: values.tradeLicenseNumber,
                proprietor: values.tradeLicenseProprietor,
            },
            // In a real app, you would upload files and get URLs.
            // Here we just use the file name as a placeholder.
            franchiseePhotoUrl: values.franchiseePhoto?.[0]?.name,
            aadharPhotoUrl: values.aadharPhoto?.[0]?.name,
            panPhotoUrl: values.panPhoto?.[0]?.name,
            tradeLicensePhotoUrl: values.tradeLicensePhoto?.[0]?.name,
            vehiclePhotoUrl: values.vehiclePhoto?.[0]?.name,
            rcBookPhotoUrl: values.rcBookPhoto?.[0]?.name,
            payoutAccountPhotoUrl: values.payoutAccountPhoto?.[0]?.name,
            settlementAccountPhotoUrl: values.settlementAccountPhoto?.[0]?.name,
        };

        const atmData = {
            siteId: values.siteId,
            machineId: values.machineId,
            location: values.location,
            address: values.address,
            latitude: values.latitude,
            longitude: values.longitude,
            landlord: { name: values.landlordName, mobile: values.landlordMobile },
            engineers: {
                machine: { name: values.machineEngineerName, mobile: values.machineEngineerMobile },
                link: { name: values.linkEngineerName, mobile: values.linkEngineerMobile },
                ups: { name: values.upsEngineerName, mobile: values.upsEngineerMobile },
            },
            vaultLockType: values.vaultLockType,
        };
        
        const newFranchisee = await addFranchiseeWithAtm(franchiseeData, atmData);

        toast({
            title: "Franchisee & ATM Added!",
            description: `${newFranchisee.name} has been added successfully.`,
        });

        router.push(`/franchisees/${newFranchisee.id}`);

    } catch (error) {
        toast({
            variant: "destructive",
            title: "Uh oh! Something went wrong.",
            description: "Could not add the franchisee. Please try again.",
        });
        console.error(error);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Franchisee & ATM</CardTitle>
        <CardDescription>Fill out the form below to add a new franchisee and their first ATM site.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <h3 className="text-xl font-bold">Franchisee Details</h3>
            
            <h4 className="text-lg font-semibold">Personal Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl> <Input placeholder="John Doe" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="mobile" render={({ field }) => ( <FormItem> <FormLabel>Mobile Number</FormLabel> <FormControl> <Input placeholder="9876543210" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="relativeName" render={({ field }) => ( <FormItem> <FormLabel>Relative's Name</FormLabel> <FormControl> <Input placeholder="Jane Doe" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="relativeMobile" render={({ field }) => ( <FormItem> <FormLabel>Relative's Mobile</FormLabel> <FormControl> <Input placeholder="9876543211" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>
            
            <Separator />
            <h4 className="text-lg font-semibold">Legal & Tax Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField control={form.control} name="aadharNumber" render={({ field }) => ( <FormItem> <FormLabel>Aadhar Number</FormLabel> <FormControl> <Input placeholder="1234 5678 9012" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                 <FormField control={form.control} name="panNumber" render={({ field }) => ( <FormItem> <FormLabel>PAN Number</FormLabel> <FormControl> <Input placeholder="ABCDE1234F" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormField control={form.control} name="tradeLicenseName" render={({ field }) => ( <FormItem> <FormLabel>Trade License Name</FormLabel> <FormControl> <Input placeholder="Doe Enterprises" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="tradeLicenseNumber" render={({ field }) => ( <FormItem> <FormLabel>Trade License Number</FormLabel> <FormControl> <Input placeholder="TLN12345" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="tradeLicenseProprietor" render={({ field }) => ( <FormItem> <FormLabel>Proprietor/Firm Name</FormLabel> <FormControl> <Input placeholder="John Doe" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>

            <Separator />
            <h4 className="text-lg font-semibold">Bank Account Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <h5 className="font-medium">Payout Account</h5>
                     <FormField control={form.control} name="payoutAccountNumber" render={({ field }) => ( <FormItem> <FormLabel>Account Number</FormLabel> <FormControl> <Input placeholder="123456789012" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                     <FormField control={form.control} name="payoutAccountIfsc" render={({ field }) => ( <FormItem> <FormLabel>IFSC Code</FormLabel> <FormControl> <Input placeholder="HDFC000123" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                </div>
                 <div className="space-y-4">
                    <h5 className="font-medium">Settlement Account</h5>
                     <FormField control={form.control} name="settlementAccountNumber" render={({ field }) => ( <FormItem> <FormLabel>Account Number</FormLabel> <FormControl> <Input placeholder="098765432109" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                     <FormField control={form.control} name="settlementAccountIfsc" render={({ field }) => ( <FormItem> <FormLabel>IFSC Code</FormLabel> <FormControl> <Input placeholder="ICIC000456" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                </div>
            </div>

            <Separator />
            <h4 className="text-lg font-semibold">Vehicle Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="vehicleNumber" render={({ field }) => ( <FormItem> <FormLabel>Vehicle Number</FormLabel> <FormControl> <Input placeholder="DL01AB1234" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="rcBookNumber" render={({ field }) => ( <FormItem> <FormLabel>RC Book Number</FormLabel> <FormControl> <Input placeholder="RC123456789" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>
            <FormField control={form.control} name="vehicleType" render={({ field }) => ( <FormItem className="space-y-3"> <FormLabel>Vehicle Type</FormLabel> <FormControl> <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"> <FormItem className="flex items-center space-x-3 space-y-0"> <FormControl> <RadioGroupItem value="four-wheeler" /> </FormControl> <FormLabel className="font-normal"> Four-Wheeler </FormLabel> </FormItem> <FormItem className="flex items-center space-x-3 space-y-0"> <FormControl> <RadioGroupItem value="two-wheeler" /> </FormControl> <FormLabel className="font-normal"> Two-Wheeler </FormLabel> </FormItem> </RadioGroup> </FormControl> <FormMessage /> </FormItem> )}/>

            <Separator />
            <h4 className="text-lg font-semibold">Document Uploads</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField control={form.control} name="franchiseePhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>Franchisee Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="aadharPhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>Aadhar Card Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="panPhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>PAN Card Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="tradeLicensePhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>Trade License Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="vehiclePhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>Vehicle Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="rcBookPhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>RC Book Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="payoutAccountPhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>Payout Account Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
              <FormField control={form.control} name="settlementAccountPhoto" render={({ field: { onChange, ...props } }) => ( <FormItem> <FormLabel>Settlement Account Photo</FormLabel> <FormControl> <Input type="file" onChange={e => onChange(e.target.files)} {...props} /> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>
            
            <Separator className='my-12' />

            <h3 className="text-xl font-bold">New ATM Site Details</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="siteId" render={({ field }) => ( <FormItem> <FormLabel>Site ID</FormLabel> <FormControl> <Input placeholder="S1-DEL-03" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="machineId" render={({ field }) => ( <FormItem> <FormLabel>Machine ID</FormLabel> <FormControl> <Input placeholder="MCH-04D" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="location" render={({ field }) => ( <FormItem> <FormLabel>Location Name</FormLabel> <FormControl> <Input placeholder="South Extension" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="address" render={({ field }) => ( <FormItem> <FormLabel>Full Address</FormLabel> <FormControl> <Input placeholder="E-1, South Extension II, New Delhi" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                 <FormField control={form.control} name="latitude" render={({ field }) => ( <FormItem> <FormLabel>Latitude</FormLabel> <FormControl> <Input type="number" placeholder="28.568" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                <FormField control={form.control} name="longitude" render={({ field }) => ( <FormItem> <FormLabel>Longitude</FormLabel> <FormControl> <Input type="number" placeholder="77.219" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>
            
            <Separator />
            <h4 className="text-lg font-semibold">ATM Contacts & Technical</h4>
            <div className="space-y-6">
                <div className="space-y-2">
                    <h5 className="font-medium">Landlord Details</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="landlordName" render={({ field }) => ( <FormItem> <FormLabel>Landlord Name</FormLabel> <FormControl> <Input placeholder="Anjali Sharma" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="landlordMobile" render={({ field }) => ( <FormItem> <FormLabel>Landlord Mobile</FormLabel> <FormControl> <Input placeholder="9876543215" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                    </div>
                </div>

                <div className="space-y-2">
                    <h5 className="font-medium">Engineer Details</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="machineEngineerName" render={({ field }) => ( <FormItem> <FormLabel>Machine Engineer</FormLabel> <FormControl> <Input placeholder="Sanjay Gupta" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="machineEngineerMobile" render={({ field }) => ( <FormItem> <FormLabel>Machine Engineer Mobile</FormLabel> <FormControl> <Input placeholder="9811112222" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="linkEngineerName" render={({ field }) => ( <FormItem> <FormLabel>Link Engineer</FormLabel> <FormControl> <Input placeholder="Anil Kumar" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="linkEngineerMobile" render={({ field }) => ( <FormItem> <FormLabel>Link Engineer Mobile</FormLabel> <FormControl> <Input placeholder="9822223333" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="upsEngineerName" render={({ field }) => ( <FormItem> <FormLabel>UPS Engineer</FormLabel> <FormControl> <Input placeholder="Vikas Singh" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={form.control} name="upsEngineerMobile" render={({ field }) => ( <FormItem> <FormLabel>UPS Engineer Mobile</FormLabel> <FormControl> <Input placeholder="9833334444" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                    </div>
                </div>
            
                <FormField control={form.control} name="vaultLockType" render={({ field }) => ( <FormItem className="space-y-3"> <FormLabel>Vault Lock Type</FormLabel> <FormControl> <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"> <FormItem className="flex items-center space-x-3 space-y-0"> <FormControl> <RadioGroupItem value="Securam" /> </FormControl> <FormLabel className="font-normal"> Securam </FormLabel> </FormItem> <FormItem className="flex items-center space-x-3 space-y-0"> <FormControl> <RadioGroupItem value="sng" /> </FormControl> <FormLabel className="font-normal"> S&amp;G </FormLabel> </FormItem> </RadioGroup> </FormControl> <FormMessage /> </FormItem> )}/>
            </div>
            
            <Button type="submit">Add Franchisee and ATM</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
