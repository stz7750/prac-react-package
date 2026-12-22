import { Toaster } from '@/components/ui/sonner.tsx';
import { ChefHat } from 'lucide-react';
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@/components/ui/alert-dialog.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.tsx';
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from '@/components/ui/popover.tsx';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel.tsx';
import { Input } from '@/components/ui/input.tsx';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field.tsx';
import { Textarea } from '@/components/ui/textarea.tsx';
import { cn } from '@/lib/utils.ts';
import { toast } from 'sonner';

const Test = () => {
	const isActive = true;
	return (
		<div>
			<Toaster />
			<div className="p-5">
				<ChefHat />
				<AlertDialog>
					<AlertDialogTrigger render={<Button variant="outline" />}>Show Dialog</AlertDialogTrigger>
					<AlertDialogContent>
						<AlertDialogHeader>
							<AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
							<AlertDialogDescription>
								This action cannot be undone. This will permanently delete your account from our servers.
							</AlertDialogDescription>
						</AlertDialogHeader>
						<AlertDialogFooter>
							<AlertDialogCancel
								onClick={() =>
									console.log('%c:::::::::::::::::::: :action', 'color:#0bb; font-weight:700;', 'action')
								}
							>
								Cancel
							</AlertDialogCancel>
							<AlertDialogAction
								onClick={() =>
									console.log('%c:::::::::::::::::::: active', 'color:#0bb; font-weight:700;', 'active')
								}
							>
								Continue
							</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
				<div className="grid-col mb-5 grid">
					<Dialog>
						<DialogTrigger>Open</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Are you absolutely sure?</DialogTitle>
								<DialogDescription>
									This action cannot be undone. This will permanently delete your account and remove your data
									from our servers.
								</DialogDescription>
							</DialogHeader>
						</DialogContent>
					</Dialog>
					<div className="mb-5"></div>
					<Popover>
						<PopoverTrigger render={<Button variant="outline" />}>Open Popover</PopoverTrigger>
						<PopoverContent>
							<PopoverHeader>
								<PopoverTitle>Title</PopoverTitle>
								<PopoverDescription>Description text here.</PopoverDescription>
							</PopoverHeader>
						</PopoverContent>
					</Popover>
				</div>
				<div className="p-10">
					<Carousel>
						<CarouselContent>
							<CarouselItem className={'basis-1/3'}>1</CarouselItem>
							<CarouselItem>2</CarouselItem>
							<CarouselItem>3</CarouselItem>
							<CarouselItem>4</CarouselItem>
							<CarouselItem>5</CarouselItem>
						</CarouselContent>
						<CarouselPrevious />
						<CarouselNext />
					</Carousel>
				</div>
				<Input placeholder="Enter text" />
				<Field>
					<FieldLabel htmlFor="textarea-message">Message</FieldLabel>
					<FieldDescription>Enter your message below.</FieldDescription>
					<Textarea id="textarea-message" placeholder="Type your message here." />
				</Field>

				<Button variant="outline" onClick={() => toast('message', { position: 'top-center' })}>
					Button
				</Button>
				<Button variant="ghost">Button</Button>
				<Button variant="link">Button</Button>
				<Button variant="destructive">Button</Button>
				<Button variant="secondary">Button</Button>
				<div className={cn(isActive ? 'text-green-500' : 'text-red-500')}>active</div>
				<div className="text-primary">primary</div>
				<div className="text-muted">muted</div>
				<div className="text-destructive">destructive</div>
			</div>
		</div>
	);
};

export default Test;
