
import { redirect } from 'next/navigation';



export async function getAllEmploye() {

	try {


		return {
			success: true,
			data: response
		}
	} catch (error) {
		console.log(error);
		return {
			success: false,
			error
		}
	}
}



